'use client';
import {useRef,useState} from 'react';
import dynamic from 'next/dynamic';
import {Menu} from 'lucide-react';
const MobileNavigation=dynamic(()=>import('./mobile-navigation'),{ssr:false});
export default function MobileMenuButton({items,contactUrl}:{items:string[][];contactUrl:string}) {
 const [open,setOpen]=useState(false),[requested,setRequested]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null);
 return <><button ref={trigger} className="icon-btn mobile-menu" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={open} aria-controls={requested?'mobile-navigation':undefined} onPointerEnter={()=>{void import('./mobile-navigation');}} onFocus={()=>{void import('./mobile-navigation');}} onClick={()=>{setRequested(true);setOpen(true);}}><Menu/></button>{requested&&<MobileNavigation open={open} onOpenChange={setOpen} items={items} contactUrl={contactUrl} trigger={trigger}/>}</>;
}
