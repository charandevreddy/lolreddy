import { createFileRoute } from "@tanstack/react-router";
import avatar from "@/assets/avatar1.jpg.asset.json";
import ProjectCard from "@/components/ProjectCard";
import Certificate from "@/components/Certificate";
import { SocialsSentence } from "@/components/Socials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Charan Dev Reddy — Frontend Developer & CTF Player" },
      { name: "description", content: "Portfolio of Charan Dev Reddy: student, frontend developer, RHCSA and cybersecurity enthusiast. Projects and certificates." },
      { property: "og:title", content: "Charan Dev Reddy — Portfolio" },
      { property: "og:description", content: "Projects and certificates of Charan Dev Reddy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="flex flex-col justify-center items-start max-w-3xl border-zinc-200 dark:border-zinc-700 mx-auto mb-8">
      <div className='flex justify-evenly flex-col-reverse sm:flex-row text-left place-items-start py-7 sm:py-20'>
        <div className='flex flex-col pt-10 sm:pt-0 '>
          <h1 className='font-bold text-2xl pb-2'>Hey there,</h1>
          <h1 className='font-bold text-5xl pb-1 tracking-tight'>I'm Charan Dev Reddy</h1>
          <h2 className="text-zinc-800 text-lg dark:text-zinc-200 mb-4 font-semibold"> Student 🎓, Frontend developer👨🏽‍💻, Looking for Internships</h2>
          <p className='text-base pt-2'> Cybersecurity enthusiast, F1 Fanatic🏎️, Active CTF Player,<br/>RedHat Certified System Administrator. Currently building projects on Network Security. 
          <br/>Ping me if there are any CTF's happening around</p>
          <SocialsSentence />
        </div>
        <div className='pl-7 w-80'>
          <img src={avatar.url} alt='thats me' className='rounded-full' fetchPriority='high' /> 
        </div>
      </div>
      
      <div className="grid gap-4 sm:grid-cols-1 w-full mb-16">
      <h1 className='font-bold text-2xl pb-2'>🛠️ These are some of my Projects :</h1>
      <ProjectCard 
      title="📈 GPAcalcy"
      url="https://gpacalcy.vercel.app/"
      github="https://github.com/charandevreddy/GPAcalcy"
      desc="You can calculate your semester GPA through this if your college doesn't provide you with a GPA like my college. It's in a scale of 10"
      />
      <ProjectCard 
      title="🥘 CookGenie"
      url="https://cookgenie.vercel.app/"
      github="https://github.com/charandevreddy/Cookgenie"
      desc="For a thought of cooking something and a Question about what to cook, then Cookgenie would be the place to get instant recipes with your given requirements and conditions.
      Made using ReactJS, Tailwindcss and API's"
      />
      <ProjectCard 
      title="🗃️ Personal Portfolio"
      url="https://charandev.vercel.app/"
      github="https://github.com/charandevreddy/charandev"
      desc="For a thought of cooking something and a Question about what to cook, then Cookgenie would be the place to get instant recipes with your given requirements and conditions.
      Made using ReactJS, Tailwindcss and API's"
      />
      <ProjectCard 
      title="🪪 Socially-Card"
      url="https://charandevreddy.github.io/portfolio/"
      github="https://github.com/charandevreddy/portfolio"
      desc="A Simple Static website which contains your basic details and social links for quick access of all at one place"
      />
      

      </div>
      <div className='grid gap-4 sm:grid-cols-1 w-full mb-16'>
      <h1 className='font-bold text-2xl pb-2'>📜 These are some of my Certificates :</h1>
        <Certificate
        title="📋 Red Hat Certified System Administrator"
        url="https://rhtapps.redhat.com/verify?certId=230-163-446"
        desc="Red Hat Enterprise Linux 9, The credential is earned after successfully passing the Red Hat Certified System Administrator (RHCSA) Exam (EX200)."
        />
        
      </div>
      

    </div>
    
  )
}
