plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "kr.nonamed.app"
    compileSdk = 36

    defaultConfig {
        applicationId = "kr.nonamed.app"
        minSdk = 26
        targetSdk = 36   // 플레이스토어: 최신 API 대상 필요
        // GitHub 빌드 번호로 자동 증가 (플레이스토어 올릴 때 매번 커져야 함)
        versionCode = 100 + (System.getenv("GITHUB_RUN_NUMBER")?.toIntOrNull() ?: 0)
        versionName = "0.3." + (System.getenv("GITHUB_RUN_NUMBER") ?: "local")
    }

    // 고정 디버그 서명 — 어느 PC·GitHub에서 빌드해도 같은 서명이라 폰에 덮어 설치됨
    signingConfigs {
        getByName("debug") {
            storeFile = rootProject.file("debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.activity:activity-ktx:1.9.3")
    implementation("androidx.work:work-runtime-ktx:2.9.1")
    implementation("androidx.fragment:fragment-ktx:1.8.5")
    implementation("androidx.biometric:biometric:1.1.0")
}
