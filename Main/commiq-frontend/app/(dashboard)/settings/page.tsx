"use client"
import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@clerk/nextjs"
import { useTheme } from "@/app/providers/ThemeProvider"
import { Moon, Sun, Monitor, Mail, Phone, MapPin, Globe, Bell, Lock, Eye, LogOut, Save } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AccessGuard } from "@/components/AccessGuard"

const SETTINGS_RULE = {
  roles: ["admin", "superadmin"],
  permissions: ["settings:manage", "dashboard:settings:manage"],
  features: ["settings"],
};

export default function SettingsPage() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [activeTab, setActiveTab] = useState("general")

  useEffect(() => {
    setMounted(true)
  }, [])

  const themeOptions = [
    { value: "light" as const, label: "Light", icon: Sun },
    { value: "dark" as const, label: "Dark", icon: Moon },
    { value: "system" as const, label: "System", icon: Monitor },
  ]

  const tabs = [
    { id: "general", label: "General", icon: "🏢" },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Lock },
    { id: "appearance", label: "Appearance", icon: Eye },
  ]

  if (!mounted) {
    return (
      <div className="min-h-screen w-full bg-white dark:bg-[#0a0e12] px-4 sm:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">Loading preferences...</p>
          </div>
          <div className="bg-white dark:bg-[#1a1f28] rounded-lg border border-gray-200 dark:border-[#21262d] shadow-sm p-6">
            <p className="text-gray-600 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <AccessGuard requirement={SETTINGS_RULE}>
      <div className="min-h-screen w-full bg-white dark:bg-[#0a0e12] px-4 sm:px-6 py-6 md:py-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">Manage your dashboard and brand preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-[#1a1f28] rounded-lg border border-gray-200 dark:border-[#21262d] shadow-sm p-4 sticky top-24">
              <div className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm md:text-base ${
                        activeTab === tab.id
                          ? "bg-[#1ed760]/10 dark:bg-[#1ed760]/15 text-[#1ed760] font-semibold"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#2d333b]"
                      }`}
                    >
                      {typeof Icon === "string" ? (
                        <span className="text-lg">{Icon}</span>
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* GENERAL SETTINGS */}
            {activeTab === "general" && (
              <>
                {/* Brand Details */}
                <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
                  <CardHeader className="border-b border-gray-200 dark:border-[#21262d]">
                    <CardTitle className="text-lg md:text-xl">Brand Details</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="brand-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Brand Name</label>
                        <input
                          id="brand-name"
                          type="text"
                          placeholder="e.g., CommIQ"
                          defaultValue="CommIQ"
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="brand-tagline" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tagline</label>
                        <input
                          id="brand-tagline"
                          type="text"
                          placeholder="e.g., Smarter Conversations. Seamless Commerce."
                          defaultValue="Smarter Conversations. Seamless Commerce."
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="brand-description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Brand Description</label>
                      <textarea
                        id="brand-description"
                        rows={3}
                        placeholder="Describe your brand..."
                        defaultValue="CommIQ is an intelligent communication platform that seamlessly integrates WhatsApp commerce with your existing business infrastructure."
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm resize-none"
                      />
                    </div>

                    <div className="pt-4">
                      <Button className="bg-[#1ed760] text-white hover:bg-[#1ca84e] flex items-center gap-2">
                        <Save className="w-4 h-4" />
                        Save Brand Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
                  <CardHeader className="border-b border-gray-200 dark:border-[#21262d]">
                    <CardTitle className="text-lg md:text-xl">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="contact-email" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                          <Mail className="w-4 h-4" /> Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="support@commiq.com"
                          defaultValue="support@commiq.com"
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                          <Phone className="w-4 h-4" /> Phone
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          placeholder="+91 9876543210"
                          defaultValue="+91 9876543210"
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-address" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                        <MapPin className="w-4 h-4" /> Address
                      </label>
                      <textarea
                        id="contact-address"
                        rows={2}
                        placeholder="Enter your business address..."
                        defaultValue="123 Business Street, Tech Park, Mumbai - 400001, India"
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm resize-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-website" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                        <Globe className="w-4 h-4" /> Website
                      </label>
                      <input
                        id="contact-website"
                        type="url"
                        placeholder="https://www.commiq.com"
                        defaultValue="https://www.commiq.com"
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm"
                      />
                    </div>

                    <div className="pt-4">
                      <Button className="bg-[#1ed760] text-white hover:bg-[#1ca84e] flex items-center gap-2">
                        <Save className="w-4 h-4" />
                        Save Contact Info
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Business Settings */}
                <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
                  <CardHeader className="border-b border-gray-200 dark:border-[#21262d]">
                    <CardTitle className="text-lg md:text-xl">Business Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="currency-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Currency</label>
                        <select id="currency-select" className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm">
                          <option>INR (₹)</option>
                          <option>USD ($)</option>
                          <option>EUR (€)</option>
                          <option>GBP (£)</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="timezone-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Timezone</label>
                        <select id="timezone-select" className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm">
                          <option>IST (UTC +5:30)</option>
                          <option>GMT (UTC)</option>
                          <option>EST (UTC -5)</option>
                          <option>PST (UTC -8)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="tax-id" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tax ID</label>
                      <input
                        id="tax-id"
                        type="text"
                        placeholder="e.g., AAACR5055K000001"
                        defaultValue="AAACR5055K000001"
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm"
                      />
                    </div>

                    <div className="pt-4">
                      <Button className="bg-[#1ed760] text-white hover:bg-[#1ca84e] flex items-center gap-2">
                        <Save className="w-4 h-4" />
                        Save Business Settings
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* NOTIFICATIONS SETTINGS */}
            {activeTab === "notifications" && (
              <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
                <CardHeader className="border-b border-gray-200 dark:border-[#21262d]">
                  <CardTitle className="text-lg md:text-xl">Notification Preferences</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  {[
                    { name: "Email Notifications", desc: "Receive updates via email" },
                    { name: "WhatsApp Alerts", desc: "Get WhatsApp notifications" },
                    { name: "Order Updates", desc: "Notify on new orders" },
                    { name: "Customer Feedback", desc: "Receive customer reviews" },
                    { name: "Weekly Reports", desc: "Get weekly summary reports" },
                    { name: "Security Alerts", desc: "Important security notifications" },
                  ].map((notif, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-[#111419] rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white text-sm">{notif.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{notif.desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        aria-label={notif.name}
                        defaultChecked
                        className="w-5 h-5 rounded border-gray-300 text-[#1ed760] cursor-pointer"
                      />
                    </div>
                  ))}

                  <div className="pt-4">
                    <Button className="bg-[#1ed760] text-white hover:bg-[#1ca84e] flex items-center gap-2">
                      <Save className="w-4 h-4" />
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* SECURITY SETTINGS */}
            {activeTab === "security" && (
              <>
                <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
                  <CardHeader className="border-b border-gray-200 dark:border-[#21262d]">
                    <CardTitle className="text-lg md:text-xl">Password & Security</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div>
                      <label htmlFor="current-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Password</label>
                      <input
                        id="current-password"
                        type="password"
                        placeholder="Enter your current password"
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">New Password</label>
                        <input
                          id="new-password"
                          type="password"
                          placeholder="Enter new password"
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Confirm Password</label>
                        <input
                          id="confirm-password"
                          type="password"
                          placeholder="Confirm new password"
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111419] border border-gray-200 dark:border-[#2d333b] rounded-lg text-gray-900 dark:text-white text-sm"
                        />
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button className="bg-[#1ed760] text-white hover:bg-[#1ca84e] flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        Update Password
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
                  <CardHeader className="border-b border-gray-200 dark:border-[#21262d]">
                    <CardTitle className="text-lg md:text-xl">Two-Factor Authentication</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-[#111419] rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Enable 2FA</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Secure your account with two-factor authentication</p>
                      </div>
                      <input
                        type="checkbox"
                        aria-label="Enable two-factor authentication"
                        className="w-5 h-5 rounded border-gray-300 text-[#1ed760] cursor-pointer"
                      />
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* APPEARANCE SETTINGS */}
            {activeTab === "appearance" && (
              <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
                <CardHeader className="border-b border-gray-200 dark:border-[#21262d]">
                  <CardTitle className="text-lg md:text-xl">Theme Preferences</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Choose your preferred theme</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {themeOptions.map((option) => {
                        const Icon = option.icon
                        const isSelected = theme === option.value

                        return (
                          <button
                            key={option.value}
                            onClick={() => setTheme(option.value)}
                            className={`relative p-4 rounded-lg border-2 transition-all ${
                              isSelected
                                ? "border-[#1ed760] bg-[#1ed760]/10 dark:bg-[#1ed760]/20"
                                : "border-gray-200 dark:border-[#2d333b] hover:border-gray-300 dark:hover:border-[#3c4452]"
                            }`}
                          >
                            <Icon
                              className={`w-8 h-8 mx-auto mb-2 ${
                                isSelected
                                  ? "text-[#1ed760]"
                                  : "text-gray-700 dark:text-gray-400"
                              }`}
                            />
                            <p
                              className={`font-medium text-sm ${
                                isSelected
                                  ? "text-[#1ed760]"
                                  : "text-gray-900 dark:text-white"
                              }`}
                            >
                              {option.label}
                            </p>
                            {isSelected && (
                              <div className="absolute top-2 right-2 w-3 h-3 bg-[#1ed760] rounded-full"></div>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200 dark:border-[#21262d]">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Current Theme</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Your dashboard is currently using{" "}
                      <span className="font-semibold text-gray-900 dark:text-white capitalize">
                        {theme === "system"
                          ? `system preference (${resolvedTheme})`
                          : theme}
                      </span>{" "}
                      theme.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 flex justify-between gap-4">
          <LogoutButton />
          <div className="text-xs text-gray-500 dark:text-gray-400">Last updated: Today at 2:30 PM</div>
        </div>
      </div>
    </div>
    </AccessGuard>
  )
}

function LogoutButton() {
  const router = useRouter()
  const { signOut } = useAuth()

  const handleLogout = async () => {
    try {
      // Clear selected organization stored before authentication
      try {
        sessionStorage.removeItem("selectedOrg")
        sessionStorage.removeItem("selectedOrganization")
      } catch (e) {
        // ignore storage errors
      }

      // Ask Clerk to sign out and redirect to the org selection page.
      // If Clerk doesn't perform a redirect, fall back to client navigation.
  await signOut({ redirectUrl: "/select-organization" })
  // small fallback in case signOut doesn't redirect
  router.push("/select-organization")
    } catch (err) {
      // If signOut failed for any reason, still navigate and clear storage
      try {
        sessionStorage.removeItem("selectedOrg")
        sessionStorage.removeItem("selectedOrganization")
      } catch {}
      router.push("/select-organization")
    }
  }

  return (
    <Button onClick={handleLogout} variant="outline" className="flex items-center gap-2 border-gray-200 dark:border-[#2d333b]">
      <LogOut className="w-4 h-4" />
      Logout
    </Button>
  )
}
