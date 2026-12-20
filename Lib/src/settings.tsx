"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconSettings } from "@NamelessLiberty/hephaestus"
import type { AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

function NyxisGeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nyxis Settings</CardTitle>
        <CardDescription>Configure preferences for Nyxis.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        No Nyxis-specific settings configured yet.
      </CardContent>
    </Card>
  )
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: NyxisGeneralSettings,
  },
]

export default settingsTabs
