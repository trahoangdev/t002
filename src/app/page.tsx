"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">shadcn/ui starter</h1>
        <p className="text-muted-foreground">
          Bo component co ban da san sang de ban phat trien giao dien.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Form</CardTitle>
          <CardDescription>Mau form voi input + textarea + toast.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Nguyen Van A" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" placeholder="Nhap noi dung..." />
          </div>
        </CardContent>
        <CardFooter className="flex gap-3">
          <Button onClick={() => toast.success("Da luu du lieu!")}>Save</Button>
          <Button
            variant="outline"
            onClick={() => toast("Da gui toast mac dinh", { description: "Tu component sonner." })}
          >
            Show Toast
          </Button>
        </CardFooter>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Sample Dialog</DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground">
              Ban co the dat form hoac noi dung chi tiet o day.
            </p>
          </DialogContent>
        </Dialog>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Open Menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.info("Dang xuat...")}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button>Primary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    </main>
  );
}
