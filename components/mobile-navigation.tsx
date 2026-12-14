'use client';
import type {RefObject} from 'react';
import Link from 'next/link';
import {Sheet,SheetContent,SheetTitle} from '@/components/ui/sheet';
export default function MobileNavigation({open,onOpenChange,items,contactUrl,trigger}:{open:boolean;onOpenChange:(open:boolean)=>void;items:string[][];contactUrl:string;trigger:RefObject<HTMLButtonElement|null>}) {
 return <Sheet open={open} onOpenChange={onOpenChange}><SheetContent id="mobile-navigation" onCloseAutoFocus={event=>{event.preventDefault();trigger.current?.focus();}}><SheetTitle>Multi Equipment</SheetTitle><nav className="mobile-nav">{items.map(([url,label])=><Link onClick={()=>onOpenChange(false)} key={url} href={url}>{label}</Link>)}</nav><a className="btn" href={contactUrl}>Chat on WhatsApp</a></SheetContent></Sheet>;
}
