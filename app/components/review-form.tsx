"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Shield, CheckCircle } from "lucide-react"
import { StarRating } from "./star-rating"

export function ReviewForm() {
  const [rating, setRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    review: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (rating > 0 && formData.name && formData.review) {
      // Here you would typically send the data to your backend
      console.log("Review submitted:", { ...formData, rating })
      setSubmitted(true)

      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: "", phone: "", review: "" })
        setRating(0)
      }, 3000)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (submitted) {
    return (
      <Card className="p-6 text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
        <h4 className="text-xl font-semibold text-green-700 mb-2">Thank You!</h4>
        <p className="text-gray-600 mb-2">आपकी समीक्षा सफलतापूर्वक जमा हो गई!</p>
        <p className="text-sm text-gray-500">Your review has been submitted successfully!</p>
      </Card>
    )
  }

  return (
    <Card className="p-6 sticky top-4">
      <h4 className="text-xl font-semibold mb-4 text-center">Write a Review</h4>
      <p className="text-sm text-gray-600 mb-6 text-center">अपना अनुभव साझा करें | Share your experience</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="reviewer-name">Name / नाम *</Label>
          <Input
            id="reviewer-name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className="mt-1"
            required
          />
        </div>

        <div>
          <Label htmlFor="reviewer-phone">Phone (Optional)</Label>
          <Input
            id="reviewer-phone"
            placeholder="Your phone number"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            className="mt-1"
          />
        </div>

        <div>
          <Label>Rating / रेटिंग *</Label>
          <div className="mt-2">
            <StarRating rating={rating} onRatingChange={setRating} size="lg" />
            {rating > 0 && (
              <p className="text-sm text-gray-600 mt-1">
                {rating === 5
                  ? "Excellent!"
                  : rating === 4
                    ? "Very Good!"
                    : rating === 3
                      ? "Good"
                      : rating === 2
                        ? "Fair"
                        : "Poor"}
              </p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="review-text">Review / समीक्षा *</Label>
          <Textarea
            id="review-text"
            placeholder="Share your experience with our service..."
            value={formData.review}
            onChange={(e) => handleInputChange("review", e.target.value)}
            className="mt-1 min-h-[100px]"
            required
          />
        </div>

        <Button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700"
          disabled={rating === 0 || !formData.name || !formData.review}
        >
          Submit Review
        </Button>
      </form>

      <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
        <p className="text-sm text-yellow-800 text-center">
          <Shield className="w-4 h-4 inline mr-1" />
          Your review helps us improve our service
        </p>
      </div>
    </Card>
  )
}
