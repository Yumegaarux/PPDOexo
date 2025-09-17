import Link from "next/link";
import { Shield, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Organization Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-blue-400" />
              <h3 className="font-bold text-xl">PPDO Digital</h3>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Provincial Planning and Development Office Digital Project
              Management System - Transforming government project management
              through innovative technology.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Provincial Capitol, Philippines</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+63 (XX) XXX-XXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@ppdo.gov.ph</span>
              </div>
            </div>
          </div>

          {/* System Features */}
          <div>
            <h3 className="font-semibold text-white mb-4">System Features</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#features"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Dashboard Hub
                </Link>
              </li>
              <li>
                <Link
                  href="#features"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Data Management
                </Link>
              </li>
              <li>
                <Link
                  href="#features"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Project Tracking
                </Link>
              </li>
              <li>
                <Link
                  href="#features"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Communication Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Resources */}
          <div>
            <h3 className="font-semibold text-white mb-4">
              Support & Resources
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/dashboard"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Access Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  User Guide
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Training Materials
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Technical Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-700">
          <div className="text-gray-400 mb-4 md:mb-0 text-sm">
            © {currentYear} Provincial Planning and Development Office. All
            rights reserved.
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-400">
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Security
            </Link>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-700 text-center">
          <p className="text-xs text-gray-500">
            This system is designed to comply with Philippine government
            standards and data protection regulations.
          </p>
        </div>
      </div>
    </footer>
  );
}
