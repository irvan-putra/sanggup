pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        // Google's Maven Central mirror first: repo1.maven.org answered 429 to the fetch of the
        // Robolectric runtime on 2 Jan, and a 429 there reads as every test failing (sanggup#38).
        // It mirrors Central, so nothing resolves to a different artifact.
        maven { url = uri("https://maven-central.storage-download.googleapis.com/maven2") }
        mavenCentral()
        // cacah, our JaCoCo fork: the tooling is pinned to a tag in app/build.gradle.kts, and
        // JitPack is where that tag is published.
        maven { url = uri("https://jitpack.io") }
    }
}
rootProject.name = "sanggup-android"
include(":app")
