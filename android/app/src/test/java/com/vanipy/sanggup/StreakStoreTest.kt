package com.vanipy.sanggup

import android.content.Context
import org.junit.Assert.assertEquals
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config
import java.time.LocalDate

/**
 * The streak as the app keeps it: app-private preferences, one write per practice stage.
 *
 * Robolectric is here for the SharedPreferences file. The rules themselves are [StreakLogic]'s and
 * are tested there; this is what the store does around them.
 */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class StreakStoreTest {
    private lateinit var context: Context

    private fun today() = LocalDate.now().toEpochDay()

    private fun seed(lastDay: Long, streak: Int) {
        context.getSharedPreferences("sanggup_streak", Context.MODE_PRIVATE)
            .edit().putLong("last_day", lastDay).putInt("streak", streak).commit()
    }

    private fun stored(): Pair<Long, Int> {
        val p = context.getSharedPreferences("sanggup_streak", Context.MODE_PRIVATE)
        return p.getLong("last_day", -10L) to p.getInt("streak", 0)
    }

    @Before
    fun setUp() {
        context = RuntimeEnvironment.getApplication()
    }

    @Test
    fun `a device with no record shows no streak`() {
        assertEquals(0, StreakStore.visible(context))
    }

    @Test
    fun `the first practice stage starts the streak at one`() {
        StreakStore.record(context)

        assertEquals(1, StreakStore.visible(context))
        assertEquals(today() to 1, stored())
    }

    @Test
    fun `a second stage on the same day does not count twice`() {
        StreakStore.record(context)
        StreakStore.record(context)

        assertEquals(1, StreakStore.visible(context))
        assertEquals(today() to 1, stored())
    }

    @Test
    fun `yesterday's streak still shows today`() {
        seed(today() - 1, 4)

        assertEquals(4, StreakStore.visible(context))
    }

    @Test
    fun `a stage logged today shows today`() {
        seed(today(), 6)

        assertEquals(6, StreakStore.visible(context))
    }

    @Test
    fun `a gap shows nothing`() {
        seed(today() - 5, 9)

        assertEquals(0, StreakStore.visible(context))
    }

    @Test
    fun `a stage after a gap starts again at one`() {
        seed(today() - 5, 9)

        StreakStore.record(context)

        assertEquals(1, StreakStore.visible(context))
        assertEquals(today() to 1, stored())
    }

    @Test
    fun `a stage yesterday extends the streak`() {
        seed(today() - 1, 4)

        StreakStore.record(context)

        assertEquals(5, StreakStore.visible(context))
    }
}
