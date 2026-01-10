import Link from "next/link";
import { defineQuery } from "next-sanity";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { LayoutTextFlip } from "../ui/layout-text-flip";
import { EncryptedText } from "../ui/encrypted-text";
import { CheckCircle2, Download, Mail, MapPin } from "lucide-react";

const HERO_QUERY = defineQuery(`*[_id == "singleton-profile"][0]{
  firstName,
  lastName,
  headline,
  headlineStaticText,
  headlineAnimatedWords,
  headlineAnimationDuration,
  shortBio,
  email,
  phone,
  location,
  availability,
  socialLinks,
  yearsOfExperience,
  profileImage
}`);

export async function HeroSection() {
  const { data: profile } = await sanityFetch({ query: HERO_QUERY });

  if (!profile) {
    return null;
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden"
    >
      {/* Background Ripple Effect */}
      <BackgroundRippleEffect rows={8} cols={27} cellSize={56} />

      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="@container">
          <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-8 @lg:gap-12 items-center">
            {/* Text Content */}
            <div className="@container/hero space-y-4 @md/hero:space-y-6">
              <h1 className="text-4xl @md/hero:text-5xl @lg/hero:text-7xl font-bold tracking-tight">
                {profile.firstName}{" "}
                <span className="text-primary">{profile.lastName}</span>
              </h1>
              
                <p className="text-xl @md/hero:text-2xl @lg/hero:text-3xl text-muted-foreground font-medium">
                <EncryptedText
        text= {profile.headline}
        encryptedClassName="text-neutral-500"
        revealedClassName="dark:text-white text-black"
        revealDelayMs={50}
      />  
                </p>
              
              <p className="text-base @md/hero:text-lg text-muted-foreground leading-relaxed">
                {profile.shortBio}
              </p>

              {profile.socialLinks && (
                <div className="flex flex-wrap gap-3 @md/hero:gap-4 pt-4">
                  {profile.socialLinks.github && (
                    <Link
                      href={profile.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 @md/hero:px-6 @md/hero:py-3 rounded-lg border hover:bg-accent transition-colors text-sm @md/hero:text-base"
                    >
                      GitHub
                    </Link>
                  )}
                  {profile.socialLinks.linkedin && (
                    <Link
                      href={profile.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 @md/hero:px-6 @md/hero:py-3 rounded-lg border hover:bg-accent transition-colors text-sm @md/hero:text-base"
                    >
                      LinkedIn
                    </Link>
                  )}
                  {profile.socialLinks.twitter && (
                    <Link
                      href={profile.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 @md/hero:px-6 @md/hero:py-3 rounded-lg border hover:bg-accent transition-colors text-sm @md/hero:text-base"
                    >
                      Twitter
                    </Link>
                  )}
                  {profile.socialLinks.website && (
                    <Link
                      href={'https://portfolio-pi-seven-pq99d5ydur.vercel.app/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 @md/hero:px-6 @md/hero:py-3 rounded-lg border hover:bg-accent transition-colors text-sm @md/hero:text-base"
                    >
                      Website
                    </Link>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-4 @md/hero:gap-6 pt-4 text-xs @md/hero:text-sm text-muted-foreground">
               {profile.email && (
    <a
      href={`mailto:${profile.email}`}
      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
    >
      <Mail className="w-5 h-5" />
      <span className="text-sm underline-offset-4 group-hover:underline">
        {profile.email}
      </span>
    </a>
  )}{profile.location && (
    <div className="flex items-center gap-3 text-muted-foreground">
      <MapPin className="w-5 h-5" />
      <span className="text-sm">{profile.location}</span>
    </div>
  )}
                {profile.availability && (
    <div className="flex items-center gap-3 text-muted-foreground">
      <CheckCircle2 className="w-5 h-5" />
      <span className="text-sm">{profile.availability}</span>
    </div>
  )}
  
    <div className="flex items-center gap-3 text-muted-foreground">
      <CheckCircle2 className="w-5 h-5 text-green-700" />
      <span className="text-sm">Available for opportunities</span>
    </div>


  {/* Download CV Button */}
<div className="flex items-center gap-3 text-muted-foreground">
  <a
    href="/cv/eitharwageh -CV.pdf"
    download="eitharwageh -CV.pdf"
    className="flex items-center justify-center w-10 h-10 rounded-full bg-background/80 hover:bg-primary hover:text-primary-foreground text-muted-foreground hover:text-primary-foreground transition-all duration-300 shadow-sm ring-1 ring-border"
    title="Download CV"
    aria-label="Download my CV"
  >
    <Download className="w-5 h-5" />
  </a>
  <span className="text-sm">CV</span>
</div>
              </div>
            </div>

          <div className="flex justify-center">
        {profile.profileImage && (
          <img
            src={urlFor(profile.profileImage).url()}
            alt="Profile"
           className='w-96'
          />
        )}
      </div>
          </div>
        </div>
      </div>
    </section>
  );
}