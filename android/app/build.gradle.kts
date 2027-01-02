plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    jacoco
}

android {
    namespace = "com.vanipy.sanggup"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.vanipy.sanggup"
        minSdk = 26
        targetSdk = 34
        versionCode = 10
        versionName = "0.2.4"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
        debug {
            // The unit-test run has to record coverage at all, or the report is skipped and the
            // gate verifies nothing.
            enableUnitTestCoverage = true
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    sourceSets["main"].assets.srcDir(layout.buildDirectory.dir("webAssets"))
    testOptions {
        unitTests {
            isIncludeAndroidResources = true
            // Robolectric defines the app's classes in its own sandbox classloader, which reports no
            // source location; without this every class a Robolectric test exercises is measured as
            // if it never ran. jdk.internal.* is out because the JDK's loader is not this app's code.
            all {
                it.extensions.configure<org.gradle.testing.jacoco.plugins.JacocoTaskExtension> {
                    setIncludeNoLocationClasses(true)
                    setExcludes(listOf("jdk.internal.*"))
                }
                // Robolectric resolves the Android framework jar it runs against itself, at test
                // time, from repo1.maven.org, and a hiccup there reads as every test failing before
                // an assertion runs (sanggup#38). It fetches from Google's Maven Central mirror
                // instead, the way menit does, so a flaky origin does not turn into red tests.
                // With -ProbolectricBundleDir=<dir> it reads the framework jar from that
                // directory and fetches nothing; android/tools/bundle_robolectric.py builds the
                // directory from what a networked test run already resolved, so no version is
                // written down by hand (sanggup#38).
                it.systemProperty("robolectric.dependency.repo.id", "central-mirror")
                it.systemProperty(
                    "robolectric.dependency.repo.url",
                    "https://maven-central.storage-download.googleapis.com/maven2",
                )
                val bundle = project.findProperty("robolectricBundleDir") as String?
                if (bundle != null) {
                    it.systemProperty(
                        "robolectric.dependency.dir",
                        rootProject.file(bundle).absolutePath,
                    )
                }
            }
        }
    }
}

// sanggup#38: the Android framework jar the Robolectric tests run against, resolved by a task of its
// own. A download that fails then fails this one named step, instead of every test failing at once
// with an IOException from inside Robolectric. The version is the one Robolectric 4.14.1 asks for at
// targetSdk 34, and the tests read the directory through -ProbolectricBundleDir.
val robolectricRuntime by configurations.creating {
    isCanBeConsumed = false
    isCanBeResolved = true
}

dependencies {
    robolectricRuntime("org.robolectric:android-all-instrumented:14-robolectric-10818077-i7")
}

val bundleRobolectric = tasks.register<Copy>("bundleRobolectric") {
    from(robolectricRuntime)
    into(layout.buildDirectory.dir("robolectric-bundle"))
}

// The learning paths are the repo's own web app, bundled so everything works offline.
val copyWeb = tasks.register<Copy>("copyWeb") {
    from(rootProject.projectDir.parentFile) {
        include("index.html", "styles.css", "app.js", "data.js", "mascot.svg", "icon.svg", "quadrant.svg", "LICENSE")
        include("vendor/**", "signoff/**", "plan/**", "kit/**")
    }
    into(layout.buildDirectory.dir("webAssets/web"))
}
tasks.matching { (it.name.endsWith("Assets") && it.name.startsWith("merge")) || it.name.contains("Lint") || it.name.startsWith("lint") }.configureEach {
    dependsOn(copyWeb)
}

dependencies {
    testImplementation("junit:junit:4.13.2")
    // Local-only JVM tests (Robolectric); never shipped in the APK.
    testImplementation("org.robolectric:robolectric:4.14.1")
    androidTestImplementation("androidx.test:runner:1.5.2")
    androidTestImplementation("androidx.test.ext:junit:1.1.5")
    androidTestImplementation("androidx.test:core:1.5.0")
}

// ---- coverage ------------------------------------------------------------------------------
// The measured classes are the ones the build actually writes, read from the directories rather
// than a guessed single path: Kotlin puts its output under tmp/kotlin-classes, Java under
// intermediates/javac. R and BuildConfig are generated from the manifest and resources, not
// written in this repo, so they are the only classes left out.
jacoco { toolVersion = "0.8.16" }

// The tooling comes from cacah, our fork of JaCoCo, pinned to the tag v0.8.17-cacah.9 so the
// version a measurement came from can be read back later. It differs from upstream only in three
// filters for bytecode the Kotlin and Compose compilers write and no call site can reach; nothing
// of ours is excluded. https://github.com/irvan-putra/cacah
//
// The agent stays on upstream. Filtering happens when the report is built, in core and report; the
// agent only records probes and applies no filter. The agent cacah publishes on JitPack does not
// instrument this app's own classes - the exec comes back with the library classes and none of
// com.vanipy - so pinning it empties the measurement while the build stays green.
configurations.configureEach {
    if (name.startsWith("jacoco")) {
        resolutionStrategy.eachDependency {
            if (requested.group == "org.jacoco" && requested.name != "org.jacoco.agent") {
                useTarget("com.github.irvan-putra.cacah:${requested.name}:v0.8.17-cacah.9")
            }
        }
    }
}

val appClasses = files(
    fileTree(layout.buildDirectory.dir("tmp/kotlin-classes/debug")) {
        include("com/vanipy/sanggup/**")
        exclude("**/R.class", "**/R\$*.class", "**/BuildConfig.class")
    },
    fileTree(layout.buildDirectory.dir("intermediates/javac/debug/compileDebugJavaWithJavac/classes")) {
        include("com/vanipy/sanggup/**")
        exclude("**/R.class", "**/R\$*.class", "**/BuildConfig.class")
    }
)

// Both layouts AGP has used for the unit-test execution data, listed together: an empty
// executionData set makes the report task skip silently, which reads as "nothing to report".
val unitData = fileTree(layout.buildDirectory) {
    include("outputs/unit_test_code_coverage/debugUnitTest/**/*.exec")
    include("jacoco/testDebugUnitTest.exec")
}

tasks.register<JacocoReport>("jacocoTestReport") {
    dependsOn("testDebugUnitTest")
    classDirectories.setFrom(appClasses)
    sourceDirectories.setFrom(files("src/main/java"))
    executionData.setFrom(unitData)
    reports {
        xml.required.set(true)
        html.required.set(true)
        csv.required.set(true)
    }
}
