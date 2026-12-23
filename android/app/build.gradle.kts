import java.net.URI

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
            }
        }
    }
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

// ---- Robolectric's Android runtime jar ------------------------------------------------
// Robolectric downloads the Android runtime it runs against at test time, into ~/.m2, which no
// CI cache covers. A hiccup at Maven Central then reads as twenty-six failing tests before a
// single assertion runs (sanggup#38). So the jar is fetched here, once, and the tests run
// offline against that copy: a failed fetch fails this one task, not every test.
val robolectricSdk = "14-robolectric-10818077-i7" // the jar for targetSdk = 34, Robolectric 4.14.1
val robolectricDeps = rootProject.layout.projectDirectory.dir(".robolectric-deps")

val fetchRobolectricAndroidAll = tasks.register("fetchRobolectricAndroidAll") {
    val jar = robolectricDeps.file("android-all-instrumented-$robolectricSdk.jar")
    outputs.file(jar)
    doLast {
        val target = jar.asFile
        if (target.isFile && target.length() > 0L) return@doLast
        target.parentFile.mkdirs()
        val url = "https://repo1.maven.org/maven2/org/robolectric/android-all-instrumented/" +
            "$robolectricSdk/android-all-instrumented-$robolectricSdk.jar"
        URI(url).toURL().openStream().use { input ->
            target.outputStream().use { output -> input.copyTo(output) }
        }
    }
}

tasks.withType<Test>().configureEach {
    dependsOn(fetchRobolectricAndroidAll)
    systemProperty("robolectric.offline", "true")
    systemProperty("robolectric.dependency.dir", robolectricDeps.asFile.absolutePath)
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
jacoco { toolVersion = "0.8.12" }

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
