"use client";

import Link from "next/link";
import { useAuth } from "@/providers/AuthProvider";
import { ROUTES } from "@/constants/routes";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, Zap, LayoutDashboard, Calendar, Settings, LogOut, Search, User } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import { signOut } from "@/lib/auth-client";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { motion, useScroll } from "framer-motion";

export function Navbar() {
    const { user, isPending, refetch } = useAuth();
    const { setTheme, theme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        return scrollY.onChange((latest) => {
            setIsScrolled(latest > 20);
        });
    }, [scrollY]);

    const handleSignOut = async () => {
        await signOut({
            fetchOptions: {
                onSuccess: () => {
                    refetch();
                    router.push(ROUTES.HOME);
                    router.refresh();
                },
            },
        });
    };

    const getDashboardRoute = () => {
        if (user?.role === "ADMIN") return ROUTES.ADMIN_DASHBOARD;
        if (user?.role === "TUTOR") return ROUTES.TUTOR_DASHBOARD;
        return ROUTES.STUDENT_DASHBOARD;
    };

    const navLinks = [
        { name: "Find Tutors", href: ROUTES.TUTORS, icon: Search },
        { name: "Categories", href: ROUTES.CATEGORIES, icon: Zap },
    ];

    if (user) {
        navLinks.push({ name: "Dashboard", href: getDashboardRoute(), icon: LayoutDashboard });
    }

    return (
        <motion.nav 
            className={cn(
                "sticky top-0 z-50 w-full transition-all duration-300",
                isScrolled 
                    ? "bg-background/70 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.3)]" 
                    : "bg-transparent border-b border-transparent"
            )}
        >
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href={ROUTES.HOME} className="flex items-center space-x-2.5 group">
                    <div className="relative flex items-center justify-center w-10 h-10 rounded-xl gradient-btn shadow-lg">
                        <Zap className="h-5 w-5 text-white" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-[neon-ping_2s_infinite]" />
                    </div>
                    <span className="font-display font-bold text-2xl tracking-tight">
                        Skill<span className="gradient-text">Bridge</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-1 border border-border/50 glass-card px-2 py-1.5 rounded-full">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                                    isActive 
                                        ? "text-primary" 
                                        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                                )}
                            >
                                {isActive && (
                                    <motion.div 
                                        layoutId="navbar-active-pill"
                                        className="absolute inset-0 bg-primary/10 rounded-full"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10 flex items-center gap-2">
                                    <link.icon className="w-4 h-4" />
                                    {link.name}
                                </span>
                            </Link>
                        );
                    })}
                </div>

                <div className="hidden md:flex items-center space-x-4">
                    {/* Theme toggle */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                        className="rounded-full text-muted-foreground hover:text-foreground hover:bg-white/10 relative overflow-hidden"
                    >
                        <motion.div
                            initial={false}
                            animate={{ rotate: theme === "dark" ? 0 : 90, scale: theme === "dark" ? 1 : 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <Moon className="h-5 w-5" />
                        </motion.div>
                        <motion.div
                            initial={false}
                            animate={{ rotate: theme === "light" ? 0 : -90, scale: theme === "light" ? 1 : 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <Sun className="h-5 w-5" />
                        </motion.div>
                        <span className="sr-only">Toggle theme</span>
                    </Button>

                    {isPending ? (
                        <div className="flex items-center space-x-2">
                            <div className="h-10 w-16 skeleton-neon rounded-full" />
                            <div className="h-10 w-24 skeleton-neon rounded-full" />
                        </div>
                    ) : user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 border-2 border-primary/20 hover:border-primary/50 transition-colors">
                                    <Avatar className="h-full w-full">
                                        <AvatarImage src={user.image || ""} alt={user.name} />
                                        <AvatarFallback className="gradient-btn text-white text-sm font-display font-bold">
                                            {user.name?.charAt(0) || "U"}
                                        </AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-64 glass-card border-white/10" align="end" sideOffset={8}>
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel className="font-normal p-3">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-10 w-10">
                                                <AvatarImage src={user.image || ""} />
                                                <AvatarFallback className="gradient-btn text-white">{user.name?.charAt(0) || "U"}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col space-y-1">
                                                <p className="text-sm font-semibold leading-none font-display">{user.name}</p>
                                                <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                                                <span className={cn(
                                                    "text-[10px] uppercase font-bold w-max mt-1 px-1.5 py-0.5 rounded-sm",
                                                    user.role === "TUTOR" ? "bg-purple-500/20 text-purple-400" :
                                                    user.role === "ADMIN" ? "bg-amber-500/20 text-amber-400" :
                                                    "bg-teal-500/20 text-teal-400"
                                                )}>
                                                    {user.role}
                                                </span>
                                            </div>
                                        </div>
                                    </DropdownMenuLabel>
                                </DropdownMenuGroup>
                                <DropdownMenuSeparator className="bg-white/10" />
                                <DropdownMenuItem asChild className="cursor-pointer focus:bg-white/10 m-1 rounded-md">
                                    <Link href={getDashboardRoute()}>
                                        <LayoutDashboard className="mr-2 h-4 w-4" />
                                        <span>Dashboard</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild className="cursor-pointer focus:bg-white/10 m-1 rounded-md">
                                    <Link href={`${getDashboardRoute()}/settings`}>
                                        <Settings className="mr-2 h-4 w-4" />
                                        <span>Settings</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="bg-white/10" />
                                <DropdownMenuItem
                                    onClick={handleSignOut}
                                    className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer m-1 rounded-md"
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Log out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <>
                            <Button variant="ghost" asChild className="rounded-full hidden md:inline-flex font-medium hover:bg-white/10">
                                <Link href="/login">Log In</Link>
                            </Button>
                            <Button
                                asChild
                                className="rounded-full hidden md:inline-flex gradient-btn border-0 shadow-lg px-6 font-semibold"
                            >
                                <Link href="/register">Sign Up Free</Link>
                            </Button>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center gap-3">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                        className="rounded-full relative overflow-hidden"
                    >
                        <motion.div
                            initial={false}
                            animate={{ rotate: theme === "dark" ? 0 : 90, scale: theme === "dark" ? 1 : 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <Moon className="h-5 w-5" />
                        </motion.div>
                        <motion.div
                            initial={false}
                            animate={{ rotate: theme === "light" ? 0 : -90, scale: theme === "light" ? 1 : 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <Sun className="h-5 w-5" />
                        </motion.div>
                    </Button>
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon" className="rounded-full glass-card border-white/10">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] glass-card border-l-white/10 p-6">
                            <div className="flex items-center gap-3 mb-8 mt-2">
                                <div className="flex items-center justify-center w-10 h-10 rounded-xl gradient-btn">
                                    <Zap className="h-5 w-5 text-white" />
                                </div>
                                <span className="font-display font-bold text-2xl">
                                    Skill<span className="gradient-text">Bridge</span>
                                </span>
                            </div>
                            <div className="flex flex-col space-y-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium",
                                            pathname === link.href || pathname.startsWith(`${link.href}/`)
                                                ? "bg-primary/20 text-primary"
                                                : "hover:bg-white/5 text-foreground/80"
                                        )}
                                    >
                                        <link.icon className="h-5 w-5" />
                                        {link.name}
                                    </Link>
                                ))}
                                
                                <div className="border-t border-white/10 pt-6 mt-4 flex flex-col space-y-3">
                                    {isPending ? (
                                        <div className="h-12 w-full skeleton-neon rounded-xl" />
                                    ) : user ? (
                                        <Button
                                            variant="destructive"
                                            className="rounded-xl h-12 w-full bg-destructive/20 text-destructive hover:bg-destructive hover:text-white transition-colors"
                                            onClick={() => { handleSignOut(); setIsOpen(false); }}
                                        >
                                            <LogOut className="mr-2 h-5 w-5" />
                                            Log out
                                        </Button>
                                    ) : (
                                        <>
                                            <Button variant="outline" asChild className="rounded-xl h-12 border-white/20" onClick={() => setIsOpen(false)}>
                                                <Link href="/login">Log In</Link>
                                            </Button>
                                            <Button asChild className="rounded-xl h-12 gradient-btn border-0" onClick={() => setIsOpen(false)}>
                                                <Link href="/register">Sign Up Free</Link>
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </motion.nav>
    );
}
