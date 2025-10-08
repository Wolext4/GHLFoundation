"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HandHeart, Users, Handshake } from "lucide-react"

export function GetInvolved() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("Thank you for your interest! We will get back to you soon.")
    setFormData({ name: "", email: "", interest: "", message: "" })
  }

  return (
    <section id="get-involved" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">Get Involved</h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us in making a difference. Your support helps us empower communities and save lives.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          <Card className="border-border hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary-foreground" />
              </div>
              <CardTitle>Volunteer</CardTitle>
              <CardDescription>Share your time and skills to support our programs and initiatives</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-border hover:border-secondary/50 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center mb-4">
                <HandHeart className="h-6 w-6 text-primary-foreground" />
              </div>
              <CardTitle>Donate</CardTitle>
              <CardDescription>
                Support our cause by donating to help vulnerable groups live healthier lives
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-border hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                <Handshake className="h-6 w-6 text-primary-foreground" />
              </div>
              <CardTitle>Partner</CardTitle>
              <CardDescription>Collaborate with us as a business or organization to amplify our impact</CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-2xl">Join Our Mission</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get in touch with you about opportunities to get involved
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interest">Area of Interest</Label>
                  <Input
                    id="interest"
                    placeholder="e.g., Volunteering, Donation, Partnership"
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about how you'd like to get involved..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Submit Application
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-primary to-secondary text-center">
            <h3 className="text-xl font-semibold text-primary-foreground mb-2">Ready to Make a Donation?</h3>
            <p className="text-primary-foreground/90 mb-4 text-sm">
              Your contribution directly supports our programs and helps us reach more communities
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              Donate Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
