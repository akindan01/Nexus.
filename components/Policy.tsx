export default function Policy() {
  return (
    <section id="policy" className="py-24 bg-white font-[family-name:var(--font-plus-jakarta-sans)] border-t border-gray-100">
      <div className="max-w-[1000px] mx-auto px-4 md:px-8">
        
        {/* Main Title */}
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-black tracking-tight">
          Privacy Policy<span className="text-red-500">.</span>
        </h2>

        {/* Content Container */}
        <div className="flex flex-col gap-10 text-black">
          
          {/* Intro Paragraph */}
          <p className="text-[15px] leading-relaxed font-medium">
            At Gapy Nexus, We Value Your Privacy And Are Committed To Protecting Any Personal Information You
            Share With Us. This Privacy Policy Explains How We Collect, Use, And Protect Your Information When You
            Visit Our Website Or Use Our Services.
          </p>

          {/* Section 1 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight uppercase">INFORMATION WE COLLECT</h3>
            <p className="text-[15px] leading-relaxed font-medium">
              We May Collect Personal Information Such As Your Name, Email Address, Phone Number, Company Name,
              And Project Details When You Contact Us, Request A Quote, Or Fill Out A Form On Our Website.
              <br className="mb-2" />
              We May Also Collect Non-Personal Information Such As Your Browser Type, Device Information, IP Address,
              And Website Usage Data To Help Us Improve Your Experience.
            </p>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">How We Use Your Information</h3>
            <p className="text-[15px] leading-relaxed font-medium">
              We Use The Information We Collect To:
            </p>
            <ul className="list-disc list-inside text-[15px] leading-relaxed font-medium flex flex-col gap-1 ml-2">
              <li>Respond To Your Inquiries</li>
              <li>Provide Our Design And Digital Services</li>
              <li>Improve Our Website And User Experience</li>
              <li>Communicate With You About Projects, Updates, Or Services</li>
              <li>Maintain The Security And Functionality Of Our Website</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">Sharing Of Information</h3>
            <p className="text-[15px] leading-relaxed font-medium">
              Gapy Nexus Does Not Sell, Rent, Or Trade Your Personal Information. We May Only Share Your Information
              With Trusted Third-Party Tools Or Service Providers That Help Us Operate Our Website Or Deliver Our
              Services.
            </p>
          </div>

          {/* Section 4 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">Cookies</h3>
            <p className="text-[15px] leading-relaxed font-medium">
              Our Website May Use Cookies And Similar Technologies To Improve Performance, Analyze Traffic, And
              Enhance Your Browsing Experience. By Using Our Website, You Agree To The Use Of Cookies Where
              Applicable.
            </p>
          </div>

          {/* Section 5 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">Data Security</h3>
            <p className="text-[15px] leading-relaxed font-medium">
              We Take Reasonable Steps To Protect Your Personal Information And Keep It Secure. However, No Online
              Transmission Or Storage System Can Be Guaranteed To Be 100% Secure.
            </p>
          </div>

          {/* Section 6 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">Third-Party Links</h3>
            <p className="text-[15px] leading-relaxed font-medium">
              Our Website May Contain Links To Third-Party Websites Or Services. We Are Not Responsible For The
              Privacy Practices Or Content Of Those External Websites.
            </p>
          </div>

          {/* Section 7 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">Your Rights</h3>
            <p className="text-[15px] leading-relaxed font-medium">
              You May Contact Us At Any Time To Request Access To, Correction Of, Or Deletion Of Your Personal
              Information, Where Applicable.
            </p>
          </div>

          {/* Section 8 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">Updates To This Policy</h3>
            <p className="text-[15px] leading-relaxed font-medium">
              Gapy Nexus May Update This Privacy Policy From Time To Time. Any Changes Will Be Posted On This Page.
            </p>
          </div>

          {/* Section 9 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">Contact Us</h3>
            <p className="text-[15px] leading-relaxed font-medium">
              If You Have Any Questions About This Privacy Policy, Please Contact Us.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
