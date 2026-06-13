import Card from './Card'
import { useRef } from 'react'


function Foreground() {

    const data = [
    {
      desc:
        "This is the content of this card. Download the file and access all resources instantly.",
      name: "Project File",
      filesize: "0.9 MB",
      close: true,
      tag: {
        isOpen: true,
        tagTitle: "Download Now",
        tagColor: "green",
      },
    },
    {
      desc:
        "UI design assets including icons, illustrations and branding resources.",
      name: "Design Kit",
      filesize: "2.4 MB",
      close: false,
      tag: {
        isOpen: true,
        tagTitle: "Download",
        tagColor: "blue",
      },
    },
    {
      desc:
        "Complete React source code with reusable components and custom hooks.",
      name: "React Bundle",
      filesize: "5.1 MB",
      close: false,
      tag: {
        isOpen: true,
        tagTitle: "Get Source",
        tagColor: "violet",
      },
    },
   
    {
      desc:
        "Premium dashboard templates and landing page designs.",
      name: "Templates Pack",
      filesize: "8.7 MB",
      close: false,
      tag: {
        isOpen: true,
        tagTitle: "Download Pack",
        tagColor: "green",
      },
    },
    {
      desc:
        "Collection of high quality images optimized for web projects.",
      name: "Image Assets",
      filesize: "12 MB",
      close: false,
      tag: {
        isOpen: true,
        tagTitle: "Download Assets",
        tagColor: "blue",
      },
    },
  ];

  const ref = useRef(null);

  return (
    <>
      <div ref={ref} className=' fixed top-0 left-0 z-[3] w-full h-full flex flex-shrink-0 flex-wrap items-center justify-center'>
{data.map((item, index) =>(
    <Card data={item} key={index} reference={ref}/>
))}
  

   </div>
    </>
  )
}

export default Foreground