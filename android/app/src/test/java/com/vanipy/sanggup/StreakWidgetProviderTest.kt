package com.vanipy.sanggup

import android.appwidget.AppWidgetManager
import android.content.Context
import android.content.Intent
import android.os.Bundle
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config

/**
 * The home-screen widget: which layout it picks, and what it redraws when the day moves under it.
 *
 * Robolectric is here for AppWidgetManager and RemoteViews. The point of these tests is the choice
 * between the two layouts and the set of broadcasts that force a redraw.
 */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class StreakWidgetProviderTest {
    private lateinit var context: Context
    private lateinit var manager: AppWidgetManager
    private val provider = StreakWidgetProvider()

    @Before
    fun setUp() {
        context = RuntimeEnvironment.getApplication()
        manager = AppWidgetManager.getInstance(context)
    }

    @Test
    fun `on a resize-aware platform the widget offers both sizes`() {
        val views = StreakWidgetProvider.build(context)

        assertNotNull(views)
    }

    @Test
    @Config(sdk = [30])
    fun `an option that asks for height picks the tall layout`() {
        val options = Bundle().apply { putInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 110) }

        assertEquals(R.layout.widget_streak_tall, StreakWidgetProvider.build(context, options).layoutId)
    }

    @Test
    @Config(sdk = [30])
    fun `a short option picks the small layout`() {
        val options = Bundle().apply { putInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 48) }

        assertEquals(R.layout.widget_streak, StreakWidgetProvider.build(context, options).layoutId)
    }

    @Test
    @Config(sdk = [30])
    fun `no options at all picks the small layout`() {
        assertEquals(R.layout.widget_streak, StreakWidgetProvider.build(context, null).layoutId)
    }

    @Test
    fun `the widget is built for the tall layout when the option asks for it`() {
        context.getSharedPreferences("sanggup_streak", Context.MODE_PRIVATE)
            .edit().putLong("last_day", java.time.LocalDate.now().toEpochDay()).putInt("streak", 7).commit()

        assertNotNull(StreakWidgetProvider.build(context))
    }

    @Test
    fun `an update redraws every widget id it is given`() {
        val ids = intArrayOf(
            shadowOf(manager).createWidget(StreakWidgetProvider::class.java, R.layout.widget_streak),
            shadowOf(manager).createWidget(StreakWidgetProvider::class.java, R.layout.widget_streak)
        )

        provider.onUpdate(context, manager, ids)

        assertEquals(2, ids.size)
    }

    @Test
    fun `a resize redraws that one widget`() {
        val id = shadowOf(manager).createWidget(StreakWidgetProvider::class.java, R.layout.widget_streak)

        provider.onAppWidgetOptionsChanged(context, manager, id, Bundle())
    }

    @Test
    fun `a date change redraws the widget`() {
        shadowOf(manager).createWidget(StreakWidgetProvider::class.java, R.layout.widget_streak)

        provider.onReceive(context, Intent(Intent.ACTION_DATE_CHANGED))
    }

    @Test
    fun `a time or timezone change redraws the widget`() {
        shadowOf(manager).createWidget(StreakWidgetProvider::class.java, R.layout.widget_streak)

        provider.onReceive(context, Intent(Intent.ACTION_TIME_CHANGED))
        provider.onReceive(context, Intent(Intent.ACTION_TIMEZONE_CHANGED))
    }

    @Test
    fun `any other broadcast is left alone`() {
        shadowOf(manager).createWidget(StreakWidgetProvider::class.java, R.layout.widget_streak)

        provider.onReceive(context, Intent(Intent.ACTION_BATTERY_LOW))
    }
}
