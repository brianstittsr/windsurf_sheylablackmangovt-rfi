"use client";

import {
  Users,
  Calendar,
  Building2,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const stats = [
  {
    title: "Total Users",
    value: "2,847",
    change: "+12.5%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Active Events",
    value: "24",
    change: "+4.3%",
    trend: "up",
    icon: Calendar,
  },
  {
    title: "Organizations",
    value: "156",
    change: "+8.1%",
    trend: "up",
    icon: Building2,
  },
  {
    title: "Registrations",
    value: "12,543",
    change: "-2.4%",
    trend: "down",
    icon: TrendingUp,
  },
];

const recentActivity = [
  {
    id: 1,
    user: "John Smith",
    action: "registered for",
    target: "NVSBE 2025",
    time: "2 minutes ago",
  },
  {
    id: 2,
    user: "Sarah Johnson",
    action: "created event",
    target: "DAP Matchmaking",
    time: "15 minutes ago",
  },
  {
    id: 3,
    user: "Mike Davis",
    action: "updated profile",
    target: "",
    time: "1 hour ago",
  },
  {
    id: 4,
    user: "Emily Brown",
    action: "cancelled registration for",
    target: "Tech Summit",
    time: "2 hours ago",
  },
  {
    id: 5,
    user: "David Wilson",
    action: "joined organization",
    target: "VA OSDBU",
    time: "3 hours ago",
  },
];

const upcomingEvents = [
  {
    id: 1,
    name: "NVSBE 2025",
    date: "Jan 15-17, 2025",
    registrations: 1250,
    capacity: 2000,
    status: "active",
  },
  {
    id: 2,
    name: "DAP Matchmaking Session",
    date: "Jan 22, 2025",
    registrations: 85,
    capacity: 100,
    status: "active",
  },
  {
    id: 3,
    name: "Small Business Workshop",
    date: "Feb 5, 2025",
    registrations: 45,
    capacity: 200,
    status: "draft",
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s what&apos;s happening with your events.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center text-xs mt-1">
                {stat.trend === "up" ? (
                  <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span
                  className={
                    stat.trend === "up" ? "text-green-500" : "text-red-500"
                  }
                >
                  {stat.change}
                </span>
                <span className="text-muted-foreground ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 pb-3 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-primary">
                      {activity.user
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user}</span>{" "}
                      <span className="text-muted-foreground">
                        {activity.action}
                      </span>{" "}
                      {activity.target && (
                        <span className="font-medium">{activity.target}</span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between pb-3 border-b border-border last:border-0 last:pb-0"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{event.name}</p>
                      <Badge
                        variant={
                          event.status === "active" ? "default" : "secondary"
                        }
                      >
                        {event.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{event.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {event.registrations} / {event.capacity}
                    </p>
                    <p className="text-xs text-muted-foreground">registrations</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
