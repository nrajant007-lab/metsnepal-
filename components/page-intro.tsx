import Link from 'next/link';
import {ChevronRight} from 'lucide-react';
export function PageIntro({ eyebrow, title, children }: {
    eyebrow?: string;
    title: string;
    children?: React.ReactNode;
}) { return <section className="page-intro"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14}/><span>{title}</span></div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h1>{title}</h1>{children && <p>{children}</p>}</div></section>; }
