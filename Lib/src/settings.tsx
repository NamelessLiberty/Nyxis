"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconBell, IconSettings } from "@NamelessLiberty/hephaestus"
import { AppNotificationsSettings, type AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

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

function NyxisNotificationsSettings() {
  return <AppNotificationsSettings appId="nyxis" appName="Nyxis" />
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: NyxisGeneralSettings,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <IconBell className="size-4" />,
    component: NyxisNotificationsSettings,
  },
]

export default settingsTabs
