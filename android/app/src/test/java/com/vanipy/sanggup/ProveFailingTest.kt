package com.vanipy.sanggup

import org.junit.Assert.assertTrue
import org.junit.Test

// Scratch: proves sanggup#38's fix on a branch, that a run whose unit tests failed records no point.
// Never merged.
class ProveFailingTest {
    @Test
    fun thisTestFailsOnPurpose() {
        assertTrue("deliberate failure for the sanggup#38 proof", false)
    }
}
