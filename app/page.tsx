"use client"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Phone, Clock, CreditCard, Shield, Fuel, CheckCircle, Star, Users, Zap } from "lucide-react"
import Image from "next/image"

export default function BPCLStation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-4 border-blue-600">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Fuel className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-900">BPCL Station</h1>
                <p className="text-sm text-gray-600">Automatic Service & Batteries</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-300">
              24×7 Open
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-4">Fuel with Trust, Drive with Confidence</h2>
              <p className="text-xl mb-6 text-blue-100">Pure fuel, pure promise. Your journey, our responsibility.</p>
              <div className="flex flex-wrap gap-4 mb-6">
                <Badge className="bg-yellow-500 text-yellow-900 hover:bg-yellow-400">✅ शुद्धता की गारंटी</Badge>
                <Badge className="bg-yellow-500 text-yellow-900 hover:bg-yellow-400">✅ भरोसेमंद सेवा</Badge>
              </div>
              <div className="flex gap-4">
                <Button size="lg" className="bg-yellow-500 text-yellow-900 hover:bg-yellow-400">
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Us
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/img1.jpeg"
                alt="BPCL Petrol Station"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              हम अपने वास्तविक ग्राहकों के लिए 24×7 उपलब्ध हैं। स्वच्छता और ग्राहक सेवा हमारी प्राथमिकता।
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-l-4 border-blue-600">
              <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Quality Assurance</h4>
              <p className="text-sm text-gray-600">शुद्धता की गारंटी</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-l-4 border-yellow-500">
              <Fuel className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Accurate Measurement</h4>
              <p className="text-sm text-gray-600">पूरे माप की भरोसेमंद सेवा</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-l-4 border-green-500">
              <CreditCard className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Digital Payments</h4>
              <p className="text-sm text-gray-600">कार्ड/UPI भुगतान की सुविधा</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-l-4 border-purple-500">
              <Clock className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">24×7 Service</h4>
              <p className="text-sm text-gray-600">24×7 सेवा उपलब्ध</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Promotional Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-400 to-yellow-500">
        <div className="container mx-auto px-4">
          <div className="text-center text-yellow-900">
            <Zap className="w-16 h-16 mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-4">Special Offers</h3>
            <p className="text-lg mb-6 max-w-3xl mx-auto">
              हम अतिरिक्त छूट और बहुत सारे लाभों के साथ नई वास्तविक पार्टियों को जोड़ रहे हैं। यदि आप वास्तव में सर्वोत्तम छूट प्राप्त करने में
              रुचि रखते हैं तो कृपया दिए गए फ़ोन नंबरों पर हमसे जुड़ें।
            </p>
            <div className="flex justify-center gap-4">
              <Badge className="bg-yellow-600 text-white text-lg px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                New Customer Benefits
              </Badge>
              <Badge className="bg-yellow-600 text-white text-lg px-4 py-2">
                <Star className="w-4 h-4 mr-2" />
                Extra Discounts
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Customer Reviews</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              ग्राहकों की राय हमारे लिए महत्वपूर्ण है | What our customers say about us
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Reviews Display */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-xl font-semibold">Customer Feedback</h4>
                  <div className="flex items-center space-x-2">
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">(4.8/5 based on 127 reviews)</span>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Sample Reviews */}
                  <Card className="p-6 border-l-4 border-blue-600">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h5 className="font-semibold text-gray-900">Rajesh Kumar</h5>
                        <p className="text-sm text-gray-500">2 days ago</p>
                      </div>
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">
                      "बहुत अच्छी सेवा! पेट्रोल की गुणवत्ता उत्कृष्ट है और स्टाफ बहुत मददगार है। 24×7 खुला रहना बहुत सुविधाजनक है।"
                    </p>
                    <p className="text-sm text-gray-600">
                      "Excellent service! Fuel quality is outstanding and staff is very helpful. 24×7 availability is
                      very convenient."
                    </p>
                  </Card>

                  <Card className="p-6 border-l-4 border-green-500">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h5 className="font-semibold text-gray-900">Priya Sharma</h5>
                        <p className="text-sm text-gray-500">1 week ago</p>
                      </div>
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">
                      "UPI payment facility is great! Clean station and accurate fuel measurement. Highly recommended!"
                    </p>
                    <p className="text-sm text-gray-600">"UPI भुगतान की सुविधा बहुत अच्छी है! साफ-सुथरा स्टेशन और सही माप।"</p>
                  </Card>

                  <Card className="p-6 border-l-4 border-purple-500">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h5 className="font-semibold text-gray-900">Amit Singh</h5>
                        <p className="text-sm text-gray-500">2 weeks ago</p>
                      </div>
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-current" />
                        ))}
                        <Star className="w-4 h-4 text-gray-300" />
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">
                      "Good service and location is convenient. Staff is courteous and fuel quality is reliable."
                    </p>
                    <p className="text-sm text-gray-600">"अच्छी सेवा और स्थान सुविधाजनक है। कर्मचारी विनम्र हैं।"</p>
                  </Card>
                </div>
              </div>
            </div>

            {/* Review Form */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-4">
                <h4 className="text-xl font-semibold mb-4 text-center">Write a Review</h4>
                <p className="text-sm text-gray-600 mb-6 text-center">अपना अनुभव साझा करें | Share your experience</p>

                <form className="space-y-4">
                  <div>
                    <Label htmlFor="reviewer-name">Name / नाम</Label>
                    <Input id="reviewer-name" placeholder="Your name" className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="reviewer-phone">Phone (Optional)</Label>
                    <Input id="reviewer-phone" placeholder="Your phone number" className="mt-1" />
                  </div>

                  <div>
                    <Label>Rating / रेटिंग</Label>
                    <div className="flex space-x-1 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="text-gray-300 hover:text-yellow-400 transition-colors"
                        >
                          <Star className="w-6 h-6 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="review-text">Review / समीक्षा</Label>
                    <Textarea
                      id="review-text"
                      placeholder="Share your experience with our service..."
                      className="mt-1 min-h-[100px]"
                    />
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Submit Review</Button>
                </form>

                <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-800 text-center">
                    <Shield className="w-4 h-4 inline mr-1" />
                    Your review helps us improve our service
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Rating Statistics */}
          <div className="mt-12 bg-gray-50 rounded-lg p-8">
            <h4 className="text-xl font-semibold text-center mb-8">Rating Breakdown</h4>
            <div className="grid md:grid-cols-5 gap-4">
              {[
                { stars: 5, count: 89, percentage: 70 },
                { stars: 4, count: 28, percentage: 22 },
                { stars: 3, count: 7, percentage: 6 },
                { stars: 2, count: 2, percentage: 1.5 },
                { stars: 1, count: 1, percentage: 0.5 },
              ].map((rating) => (
                <div key={rating.stars} className="text-center">
                  <div className="flex justify-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < rating.stars ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <div className="text-sm font-semibold">{rating.count}</div>
                  <div className="text-xs text-gray-500">{rating.percentage}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-gray-600">Kuldeep Nagar, Ambala Cantt</p>
                    <p className="text-gray-600">Pin Code: 133001</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-semibold">Phone Numbers</p>
                    <p className="text-gray-600">9305913559</p>
                    <p className="text-gray-600">8858925171</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-semibold">Operating Hours</p>
                    <p className="text-gray-600">24×7 Available</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-blue-600 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Promise</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 mt-1" />
                  <p>"Drive safe, come back soon!"</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 mt-1" />
                  <p>"Every drop counts, every customer matters."</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 mt-1" />
                  <p>"शुद्ध तेल – सही माप – भरोसेमंद सेवा!"</p>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-700 rounded-lg">
                <p className="text-center font-semibold text-yellow-300">
                  आज ही आइए और हमारे ईंधन की गुणवत्ता का अनुभव कीजिए!
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <Fuel className="w-4 h-4 text-blue-900" />
              </div>
              <h4 className="text-xl font-bold">BPCL - Bharat Petroleum Corporation Limited</h4>
            </div>
            <p className="text-blue-200 mb-4">आपकी सेवा में उपस्थित हैं | Serving you with dedication</p>
            <div className="flex justify-center space-x-6 text-sm">
              <span>Quality Fuel</span>
              <span>•</span>
              <span>Trusted Service</span>
              <span>•</span>
              <span>24×7 Available</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
