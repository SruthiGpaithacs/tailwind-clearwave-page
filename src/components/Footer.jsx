function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h2 className="text-3xl font-bold">Clearwave</h2>

            <p className="text-gray-400 mt-4 leading-7">
              Modern workflow platform for productive teams around the world.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-xl font-semibold mb-5">Product</h3>

            <ul className="space-y-3 text-gray-400">
              <li><a href="#">Features</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Integrations</a></li>
              <li><a href="#">Updates</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-semibold mb-5">Resources</h3>

            <ul className="space-y-3 text-gray-400">
              <li><a href="#">Blog</a></li>
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Community</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-5">Contact</h3>

            <ul className="space-y-3 text-gray-400">
              <li>Email</li>
              <li>Phone</li>
              <li>Support</li>
              <li>Careers</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
          © 2026 Clearwave. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;