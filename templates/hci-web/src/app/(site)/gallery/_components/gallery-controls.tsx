"use client";

import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Eyebrow } from "@/components/chrome/instrument";
import { hciCaptionClass, hciLabelClass } from "@/lib/control";

export function GalleryControls() {
  const [armed, setArmed] = useState(false);
  const [mode, setMode] = useState<"hold" | "stream">("hold");
  const [captures, setCaptures] = useState(0);

  return (
    <section
      id="chrome"
      className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-0"
    >
      <div className="flex flex-col gap-2">
        <Eyebrow>Controls</Eyebrow>
        <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
          Registry atoms
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          Expanding toward the coss ui surface — Base UI where interaction needs
          it, HCI chrome throughout (radius 0, mono labels, no pills).
        </p>
      </div>

      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Buttons · toggle · kbd</h3>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">Default</Button>
            <Button size="sm" variant="primary">
              Primary
            </Button>
            <Button size="sm" variant="ghost">
              Ghost
            </Button>
            <Button size="sm" variant="destructive">
              Destroy
            </Button>
            <Toggle size="sm" defaultPressed>
              Hold
            </Toggle>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Field · input · select · textarea</h3>
          <div className="grid max-w-xl gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="gallery-channel">Channel</FieldLabel>
              <Input id="gallery-channel" defaultValue="CH-A · -12.4 dB" />
              <FieldDescription>Mono dense input</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="gallery-mode">Mode</FieldLabel>
              <Select id="gallery-mode" defaultValue="hold">
                <option value="hold">Hold</option>
                <option value="stream">Stream</option>
              </Select>
            </Field>
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="gallery-notes">Notes</FieldLabel>
              <Textarea
                id="gallery-notes"
                rows={3}
                defaultValue="Capture window · 00:12:04"
              />
            </Field>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Idle</Badge>
            <Badge variant="success">Lock</Badge>
            <Badge variant="warning">Warn</Badge>
            <Badge variant="destructive">Fault</Badge>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Checkbox · radio · switch</h3>
          <div className="flex flex-wrap items-center gap-6">
            <label className={`flex items-center gap-2 ${hciCaptionClass}`}>
              <Checkbox defaultChecked />
              Sync lock
            </label>
            <RadioGroup defaultValue="a" className="flex flex-row gap-4">
              <label className={`flex items-center gap-2 ${hciCaptionClass}`}>
                <RadioGroupItem value="a" />
                A
              </label>
              <label className={`flex items-center gap-2 ${hciCaptionClass}`}>
                <RadioGroupItem value="b" />
                B
              </label>
            </RadioGroup>
            <label className={`flex items-center gap-2 ${hciCaptionClass}`}>
              <Switch defaultChecked />
              Armed
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Tabs · progress · avatar</h3>
          <Tabs defaultValue="hold">
            <TabsList>
              <TabsTrigger value="hold">Hold</TabsTrigger>
              <TabsTrigger value="stream">Stream</TabsTrigger>
              <TabsTrigger value="arm">Arm</TabsTrigger>
            </TabsList>
            <TabsContent value="hold" className="pt-2">
              <Progress value={72} className="max-w-xs" />
            </TabsContent>
            <TabsContent value="stream" className="pt-2">
              <Progress value={94} className="max-w-xs" />
            </TabsContent>
            <TabsContent value="arm" className="pt-2">
              <Progress value={38} className="max-w-xs" />
            </TabsContent>
          </Tabs>
          <div className="flex items-center gap-3 pt-1">
            <Avatar>
              <AvatarFallback>EG</AvatarFallback>
            </Avatar>
            <Skeleton className="h-3 w-32" />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Breadcrumb · table</h3>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Site</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/console">Console</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Levels</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Channel</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>State</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>CH-A</TableCell>
                <TableCell>-12.4</TableCell>
                <TableCell>Lock</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>CH-B</TableCell>
                <TableCell>-8.1</TableCell>
                <TableCell>Idle</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Alert · dialog · tooltip · empty</h3>
          <Alert variant="warning" className="max-w-lg">
            <AlertTitle>Thermal warn</AlertTitle>
            <AlertDescription>
              Channel C approaching limit · 38°
            </AlertDescription>
          </Alert>
          <div className="flex flex-wrap items-center gap-2">
            <Dialog>
              <DialogTrigger render={<Button size="sm" variant="secondary" />}>
                Open dialog
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Arm capture?</DialogTitle>
                  <DialogDescription>
                    Arms the workstation for the next stream window.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button size="sm" variant="ghost">
                    Cancel
                  </Button>
                  <Button size="sm" variant="primary">
                    Arm
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger render={<Button size="sm" variant="ghost" />}>
                  Hover tip
                </TooltipTrigger>
                <TooltipContent>Sync lock · 94</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <Empty className="min-h-28 border border-border">
            <EmptyHeader>
              <EmptyTitle>No sessions</EmptyTitle>
              <EmptyDescription>Arm a channel to start capture</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm" variant="primary">
                New session
              </Button>
            </EmptyContent>
          </Empty>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Demo strip</h3>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={mode === "hold" ? "primary" : "ghost"}
              onClick={() => setMode("hold")}
            >
              Hold
            </Button>
            <Button
              size="sm"
              variant={mode === "stream" ? "primary" : "ghost"}
              onClick={() => setMode("stream")}
            >
              Stream
            </Button>
            <Button
              size="sm"
              variant={armed ? "destructive" : "primary"}
              onClick={() => setArmed((v) => !v)}
            >
              {armed ? "Disarm" : "Arm"}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              disabled={!armed}
              onClick={() => setCaptures((n) => n + 1)}
            >
              Capture
            </Button>
          </div>
          <p className={hciCaptionClass}>
            Mode · {mode} · Armed · {armed ? "yes" : "no"} · Captures ·{" "}
            {captures}
          </p>
        </div>
      </div>
    </section>
  );
}
