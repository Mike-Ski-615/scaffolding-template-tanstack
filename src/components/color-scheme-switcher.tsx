import { colorScheme } from "#/lib/color-scheme"
import { usePreference } from "@ui-sdk/react/preferences"
import {
    SegmentedControl,
    SegmentedControlIndicator,
    SegmentedControlItem,
} from "@ui-sdk/react/segmented-control"

function ColorSchemeSwitcher() {
    const { value } = usePreference(colorScheme)

    return (
        <SegmentedControl
            aria-label="Color scheme"
            value={value}
            onValueChange={(next) => next && colorScheme.set(next)}
        >
            <SegmentedControlIndicator />
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
            <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
            <SegmentedControlItem value="system">System</SegmentedControlItem>
        </SegmentedControl>
    )
}

export { ColorSchemeSwitcher }
