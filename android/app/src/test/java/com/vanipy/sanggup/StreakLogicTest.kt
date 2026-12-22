package com.vanipy.sanggup

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class StreakLogicTest {
    @Test fun firstPracticeStartsAtOne() = assertEquals(1, StreakLogic.record(-10, 0, 100))
    @Test fun sameDayDoesNotDoubleCount() = assertEquals(3, StreakLogic.record(100, 3, 100))
    @Test fun nextDayExtends() = assertEquals(4, StreakLogic.record(99, 3, 100))
    @Test fun gapResetsToOne() = assertEquals(1, StreakLogic.record(97, 5, 100))
    @Test fun visibleBrokenAfterGap() = assertEquals(0, StreakLogic.visible(97, 5, 100))
    @Test fun visibleKeepsYesterday() = assertEquals(5, StreakLogic.visible(99, 5, 100))
    @Test fun atRiskOnlyWhenYesterday() {
        assertTrue(StreakLogic.atRisk(99, 5, 100))
        assertFalse(StreakLogic.atRisk(100, 5, 100))
    }
}

/** The two sides of the rules the first seven cases did not take. */
class StreakLogicEdgesTest {
    @Test fun visibleOnTheSameDay() = assertEquals(3, StreakLogic.visible(100, 3, 100))
    @Test fun visibleWithNoStreakAtAll() = assertEquals(0, StreakLogic.visible(-10, 0, 100))
    @Test fun atRiskNeedsAStreakToLose() = assertFalse(StreakLogic.atRisk(99, 0, 100))
    @Test fun recordIgnoresAFutureDay() = assertEquals(1, StreakLogic.record(101, 3, 100))
}
