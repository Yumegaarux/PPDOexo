import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowUpRight,
  BarChart3,
  Database,
  Kanban,
  MessageSquare,
  MapPin,
  Calendar,
  Users,
  Shield,
  Zap,
  CheckCircle2,
  Globe,
  Clock,
  FileText,
} from "lucide-react";
import { createClient } from "../../supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navbar />
      <Hero />

      {/* Core Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4" variant="outline">
              Core Features
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              Comprehensive Project Management Solution
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Four integrated modules designed specifically for government
              project management needs, transforming manual processes into
              efficient digital workflows.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: "Dashboard Hub",
                description:
                  "Executive summary dashboard with customizable widgets, interactive charts, and department-specific views for real-time project status tracking.",
                features: [
                  "Customizable Widgets",
                  "Interactive Charts",
                  "Department Views",
                  "Real-time Status",
                ],
              },
              {
                icon: <Database className="w-8 h-8" />,
                title: "Data Management System",
                description:
                  "Standardized input forms with validation, bulk import functionality, and automated report generation to replace Excel-based processes.",
                features: [
                  "Form Validation",
                  "Bulk Import",
                  "Automated Reports",
                  "Data Standards",
                ],
              },
              {
                icon: <Kanban className="w-8 h-8" />,
                title: "Visual Project Tracking",
                description:
                  "Kanban-style boards with drag-and-drop task management, Gantt charts, and geotagging for location-based project visualization.",
                features: [
                  "Kanban Boards",
                  "Gantt Charts",
                  "Geotagging",
                  "Task Management",
                ],
              },
              {
                icon: <MessageSquare className="w-8 h-8" />,
                title: "Communication Center",
                description:
                  "Direct messaging between departments, notification alerts for status changes, and AI chatbot for 24/7 support assistance.",
                features: [
                  "Direct Messaging",
                  "Smart Alerts",
                  "AI Chatbot",
                  "24/7 Support",
                ],
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-blue-600"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="text-blue-600 bg-blue-50 p-3 rounded-lg">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2">
                    {feature.features.map((item, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Government Benefits Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Built for Government Excellence
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto text-lg">
              Professional interface designed with Philippine government
              standards in mind, ensuring compliance and efficiency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Government-Grade Security",
                description: "Bank-level encryption and security protocols",
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: "Responsive Design",
                description: "Works seamlessly on all devices and platforms",
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: "Offline Capabilities",
                description:
                  "Continue working even without internet connection",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Multi-Department Support",
                description: "Designed for cross-departmental collaboration",
              },
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <div className="text-white">{benefit.icon}</div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-blue-100 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Transforming Government Operations
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See the measurable impact of digital transformation on project
              management efficiency.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">75%</div>
              <div className="text-gray-600">Faster Project Completion</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">90%</div>
              <div className="text-gray-600">Reduction in Manual Work</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                100%
              </div>
              <div className="text-gray-600">Real-time Visibility</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-orange-600 mb-2">
                24/7
              </div>
              <div className="text-gray-600">System Availability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Visualization */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Streamlined Workflow Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From project initiation to completion, our system guides you
              through every step with intelligent automation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: <FileText className="w-6 h-6" />,
                title: "Project Planning",
                description:
                  "Create and structure projects with standardized templates and automated validation.",
              },
              {
                step: "02",
                icon: <Users className="w-6 h-6" />,
                title: "Team Collaboration",
                description:
                  "Assign tasks, track progress, and communicate seamlessly across departments.",
              },
              {
                step: "03",
                icon: <CheckCircle2 className="w-6 h-6" />,
                title: "Completion & Reporting",
                description:
                  "Generate comprehensive reports and analytics for stakeholder review.",
              },
            ].map((step, index) => (
              <Card
                key={index}
                className="text-center p-8 hover:shadow-lg transition-shadow"
              >
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {step.step}
                </div>
                <div className="text-blue-600 mb-4 flex justify-center">
                  {step.icon}
                </div>
                <CardTitle className="mb-3">{step.title}</CardTitle>
                <CardDescription className="text-base">
                  {step.description}
                </CardDescription>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Your Project Management?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
            Join the digital transformation and experience the future of
            government project management today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="/dashboard"
              className="inline-flex items-center px-8 py-4 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium shadow-lg"
            >
              Access Dashboard
              <ArrowUpRight className="ml-2 w-5 h-5" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center px-8 py-4 text-gray-300 border border-gray-600 rounded-lg hover:bg-gray-700 transition-colors text-lg font-medium"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
