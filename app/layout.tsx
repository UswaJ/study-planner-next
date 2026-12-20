import Link from 'next/link';
import './style.css';
export const metadata = {title:'Study Planner',description:'A simple study catalogue'};
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><header><nav><Link href="/">Study Planner</Link><div><Link href="/tasks">Tasks</Link><Link href="/about">About</Link></div></nav></header><main>{children}</main><footer>Uswa Jamil · SP24-BCS-094</footer></body></html>;
}
