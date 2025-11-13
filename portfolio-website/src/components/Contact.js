import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
          Let's Create Something Amazing Together
        </h2>
        
        <p className="text-center text-lg mb-12 max-w-3xl mx-auto opacity-90">
          I'm actively seeking opportunities to contribute to innovative teams that value user-centered design, 
          creative problem-solving, and continuous improvement. Whether you're building the next great design or 
          refining an existing experience, I'd love to discuss how my skills and passion for design can help bring 
          your vision to life.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-3">Ready to Collaborate</h3>
            <p className="opacity-90">
              Open to full-time positions, contract work, and freelance projects in UI/UX design, 
              focusing on web and mobile applications.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-3">What I Bring</h3>
            <p className="opacity-90">
              User-centered design thinking, technical proficiency, attention to detail, and a genuine 
              passion for creating delightful digital experiences.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-3">Let's Connect</h3>
            <p className="opacity-90">
              Reach out via email or LinkedIn to discuss opportunities, share ideas, or simply connect 
              over our shared love of great design.
            </p>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Contact Details</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1">Email</p>
                <a 
                  href="mailto:monisha30052002@gmail.com"
                  className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                >
                  monisha30052002@gmail.com
                </a>
              </div>
              <a
                href="mailto:monisha30052002@gmail.com"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                Send Email
              </a>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1">LinkedIn</p>
                <p className="text-gray-700 font-semibold">V Monisha</p>
              </div>
              <a
                href="https://www.linkedin.com/in/v-monisha"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                Connect
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-12 opacity-75">
        <p>&copy; 2025 V Monisha. All rights reserved.</p>
      </div>
    </section>
  );
};

export default Contact;
