'use client'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-neutral-light to-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <span className="text-xl font-semibold text-foreground">DataFlow</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-foreground hover:text-primary transition-colors">Dashboard</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">Features</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">Pricing</a>
          </nav>
          <button className="btn-primary">Get Started</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold text-balance">
              Manage your data
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                with elegance
              </span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto text-balance leading-relaxed">
              Experience a modern, intuitive CRUD application designed to streamline your workflow and boost productivity. Built with precision and care.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="btn-primary text-lg py-4 px-8">
              Start Managing Data
            </button>
            <button className="btn-secondary text-lg py-4 px-8">
              Learn More
            </button>
          </div>
        </div>

        {/* Visual Element */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="card backdrop-blur-sm border-2 border-primary/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✨</span>
                </div>
                <h3>Create</h3>
                <p className="text-sm text-text-secondary mt-2">Add new entries effortlessly</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">👁️</span>
                </div>
                <h3>Read</h3>
                <p className="text-sm text-text-secondary mt-2">View and explore your data</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚙️</span>
                </div>
                <h3>Update & Delete</h3>
                <p className="text-sm text-text-secondary mt-2">Manage with full control</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-white/50 border-t border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2>Why Choose DataFlow</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Designed with modern standards and best practices in mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Lightning Fast', desc: 'Optimized performance for seamless operations' },
              { title: 'Secure & Reliable', desc: 'Enterprise-grade security standards' },
              { title: 'Intuitive Design', desc: 'User-friendly interface for everyone' },
              { title: 'Responsive Layout', desc: 'Works perfectly on all devices' },
              { title: 'Real-time Updates', desc: 'Instant synchronization across platforms' },
              { title: 'Easy Integration', desc: 'Seamless API integration available' },
            ].map((feature, idx) => (
              <div key={idx} className="card group hover:border-primary transition-all">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold">✓</span>
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-text-secondary">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12 border border-primary/20">
          <h2>Ready to transform your data management?</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Join thousands of users who trust DataFlow for their CRUD operations
          </p>
          <button className="btn-primary text-lg py-4 px-8 mx-auto">
            Start Your Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-white/50 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">D</span>
                </div>
                <span className="font-semibold">DataFlow</span>
              </div>
              <p className="text-sm text-text-secondary">Modern data management made simple</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-text-secondary">
            <p>&copy; 2024 DataFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
