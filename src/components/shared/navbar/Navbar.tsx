import Link from 'next/link';
import React from 'react';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuIndicator,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    NavigationMenuViewport,
} from "@/components/ui/navigation-menu"


const Navbar = () => {
    return (
        <header className='py-4 shadow-xl'>
            <nav className='flex justify-around items-center gap-4 px-4'>
                <div className=''>
                    <Link href="/">ByteBridge BPO</Link>
                </div>
                <div className='grow'>
                    <ul className='flex justify-around items-center'>
                        <li>
                            <NavigationMenu >
                                <NavigationMenuList >
                                    <NavigationMenuItem>
                                        <NavigationMenuLink href='/' className='bg-amber-500 rounded-md text-[16px] font-semibold hover:bg-amber-400'>Home</NavigationMenuLink>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </li>
                        <li>
                            <NavigationMenu>
                                <NavigationMenuList>
                                    <NavigationMenuItem>
                                        <NavigationMenuTrigger className='bg-amber-500 rounded-md text-[16px] font-semibold'>Services</NavigationMenuTrigger>
                                        <NavigationMenuContent>
                                            <NavigationMenuLink href='/digitalmarketing' className=''>Digital Marketing</NavigationMenuLink>
                                            <NavigationMenuLink href='/leadgeneration' >Lead Generation</NavigationMenuLink>
                                            <NavigationMenuLink href='/socialmediamarketing' >Social Media Marketing</NavigationMenuLink>
                                            <NavigationMenuLink href='/webdevelopment' >Web Development</NavigationMenuLink>
                                            <NavigationMenuLink href='/virtualassistant' >Virtual Assistant</NavigationMenuLink>
                                        </NavigationMenuContent>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </li>
                        <li>
                            <NavigationMenu >
                                <NavigationMenuList >
                                    <NavigationMenuItem>
                                        <NavigationMenuLink href='/aboutus' className='bg-amber-500 rounded-md text-[16px] font-semibold hover:bg-amber-400'>About Us</NavigationMenuLink>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </li>
                        <li>
                            <NavigationMenu >
                                <NavigationMenuList >
                                    <NavigationMenuItem>
                                        <NavigationMenuLink href='/portfolio' className='bg-amber-500 rounded-md text-[16px] font-semibold hover:bg-amber-400'>Portfolio</NavigationMenuLink>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </li>
                        <li>
                            <NavigationMenu >
                                <NavigationMenuList >
                                    <NavigationMenuItem>
                                        <NavigationMenuLink href='/contactus' className='bg-amber-500 rounded-md text-[16px] font-semibold hover:bg-amber-400'>Contact Us</NavigationMenuLink>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </li>
                    </ul>
                </div>
                <div className=''>
                    <button className='bg-blue-400'>log in</button>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;