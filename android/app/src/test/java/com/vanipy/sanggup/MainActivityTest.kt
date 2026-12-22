package com.vanipy.sanggup

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.widget.TextView
import android.view.View
import android.view.ViewGroup
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config

/**
 * The screen: the streak in the header, the web view it wraps, and the two places it leaves the app.
 *
 * Robolectric is here for the WebView and the activity lifecycle. The links are the interesting
 * part: a file link must stay inside the bundled app, and anything else must go to the browser
 * rather than load inside it.
 */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class MainActivityTest {
    private lateinit var context: Context

    @Before
    fun setUp() {
        context = RuntimeEnvironment.getApplication()
    }

    private fun seed(streak: Int) {
        context.getSharedPreferences("sanggup_streak", Context.MODE_PRIVATE)
            .edit().putLong("last_day", java.time.LocalDate.now().toEpochDay()).putInt("streak", streak).commit()
    }

    private fun create(): MainActivity {
        val activity = Robolectric.buildActivity(MainActivity::class.java)
            .create().start().resume().visible().get()
        // onCreate posts the animation start; run it so the posted work is measured too.
        shadowOf(android.os.Looper.getMainLooper()).idle()
        return activity
    }

    private fun streakText(activity: MainActivity): TextView {
        val found = ArrayList<TextView>()
        collect(activity.window.decorView, TextView::class.java, found)
        return found.first { it.text.toString().contains("streak") }
    }

    private fun web(activity: MainActivity): WebView {
        val found = ArrayList<WebView>()
        collect(activity.window.decorView, WebView::class.java, found)
        return found.first()
    }

    private fun <T : View> collect(view: View, type: Class<T>, found: MutableList<T>) {
        if (type.isInstance(view)) found.add(type.cast(view))
        if (view is ViewGroup) for (i in 0 until view.childCount) collect(view.getChildAt(i), type, found)
    }

    private fun request(url: String): WebResourceRequest = object : WebResourceRequest {
        override fun getUrl(): Uri = Uri.parse(url)
        override fun isForMainFrame(): Boolean = true
        override fun isRedirect(): Boolean = false
        override fun hasGesture(): Boolean = false
        override fun getMethod(): String = "GET"
        override fun getRequestHeaders(): MutableMap<String, String> = HashMap()
    }

    @Test
    fun `a device with no streak says so`() {
        assertEquals("No streak yet. Log a practice stage.", streakText(create()).text.toString())
    }

    @Test
    fun `a streak is shown as a day count`() {
        seed(3)

        assertEquals("3 day streak", streakText(create()).text.toString())
    }

    @Test
    fun `the bridge records a practice stage and updates the header`() {
        val activity = create()
        assertEquals("No streak yet. Log a practice stage.", streakText(activity).text.toString())

        activity.Bridge().stageDone()
        shadowOf(android.os.Looper.getMainLooper()).idle()

        assertEquals("1 day streak", streakText(activity).text.toString())
        assertEquals(1, StreakStore.visible(context))
    }

    @Test
    fun `coming back to the screen re-reads the streak`() {
        val controller = Robolectric.buildActivity(MainActivity::class.java).create()
        val activity = controller.get()
        seed(5)

        controller.resume()

        assertEquals("5 day streak", streakText(activity).text.toString())
    }

    @Test
    fun `the bundled app is loaded from assets`() {
        val activity = create()

        assertEquals("file:///android_asset/web/index.html", shadowOf(web(activity)).lastLoadedUrl)
    }

    @Test
    fun `a file link stays inside the web view`() {
        val activity = create()

        val handled = web(activity).webViewClient.shouldOverrideUrlLoading(
            web(activity), request("file:///android_asset/web/plan/index.html"))

        assertEquals(false, handled)
        assertEquals(null, shadowOf(activity).nextStartedActivity)
    }

    @Test
    fun `an outside link opens in the browser`() {
        val activity = create()

        val handled = web(activity).webViewClient.shouldOverrideUrlLoading(
            web(activity), request("https://example.com/a-page"))

        assertTrue(handled)
        val started: Intent? = shadowOf(activity).nextStartedActivity
        assertNotNull(started)
        assertEquals(Intent.ACTION_VIEW, started!!.action)
        assertEquals("https://example.com/a-page", started.data.toString())
    }

    @Test
    fun `back goes back inside the web view when it can`() {
        val activity = create()
        shadowOf(web(activity)).setCanGoBack(true)

        activity.onBackPressed()

        assertEquals(false, activity.isFinishing)
    }

    @Test
    fun `back leaves the app when the web view has nowhere to go`() {
        val activity = create()

        activity.onBackPressed()

        assertEquals(true, activity.isFinishing)
    }
}
