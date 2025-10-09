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
        <header className='py-4 shadow-xl bg-transparent w-full fixed top-0 left-0 opacity-80'>
            <nav className='flex justify-around items-center gap-4 px-4 max-w-7xl mx-auto'>
                <div className=''>
                    <Link href="/">ByteBridge BPO</Link>
                </div>
                <div className='grow'>
                    <ul className='flex justify-around items-center'>
                        <li>
                            <NavigationMenu >
                                <NavigationMenuList >
                                    <NavigationMenuItem>
                                        <NavigationMenuLink href='/' className='bg-amber-500 rounded-md hover:bg-amber-400'>Home</NavigationMenuLink>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </li>
                        <li>
                            <NavigationMenu>
                                <NavigationMenuList>
                                    <NavigationMenuItem className='bg-amber-500 hover:bg-amber-400 rounded-md '>
                                        <NavigationMenuTrigger className='bg-amber-500 rounded-md'>Services</NavigationMenuTrigger>
                                        <NavigationMenuContent>
                                            <NavigationMenuLink href='/digitalmarketing' className='bg-amber-400 hover:bg-amber-300 rounded-md'>Digital Marketing</NavigationMenuLink>
                                            <NavigationMenuLink href='/leadgeneration' className='bg-amber-400 hover:bg-amber-300 rounded-md'>Lead Generation</NavigationMenuLink>
                                            <NavigationMenuLink href='/socialmediamarketing' className='bg-amber-400 hover:bg-amber-300 rounded-md'>Social Media Marketing</NavigationMenuLink>
                                            <NavigationMenuLink href='/webdevelopment' className='bg-amber-400 hover:bg-amber-300 rounded-md'>Web Development</NavigationMenuLink>
                                            <NavigationMenuLink href='/virtualassistant' className='bg-amber-400 hover:bg-amber-300 rounded-md'>Virtual Assistant</NavigationMenuLink>
                                        </NavigationMenuContent>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </li>
                        
                        <li>
                            <NavigationMenu >
                                <NavigationMenuList >
                                    <NavigationMenuItem>
                                        <NavigationMenuLink href='/aboutus' className='bg-amber-500 rounded-md hover:bg-amber-400'>About Us</NavigationMenuLink>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </li>
                        <li>
                            <NavigationMenu >
                                <NavigationMenuList >
                                    <NavigationMenuItem>
                                        <NavigationMenuLink href='/portfolio' className='bg-amber-500 rounded-md hover:bg-amber-400'>Portfolio</NavigationMenuLink>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </li>
                        <li>
                            <NavigationMenu >
                                <NavigationMenuList >
                                    <NavigationMenuItem>
                                        <NavigationMenuLink href='/contactus' className='bg-amber-500 rounded-md hover:bg-amber-400'>Contact Us</NavigationMenuLink>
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