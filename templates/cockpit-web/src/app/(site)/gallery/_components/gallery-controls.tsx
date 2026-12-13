"use client";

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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Icon } from "@/components/ui/icon";
import { cockpitGlyphs } from "@/lib/glyphs";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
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
import { DemoStrip } from "@/components/demo-strip";
import { ChartFrame, ChartLegend, ChartTitle } from "@/components/ui/chart";
import { Eyebrow } from "@/components/chrome/instrument";
import { hciCaptionClass, hciLabelClass } from "@/lib/control";
import { galleryBlocks, galleryUiAtoms } from "./gallery-inventory";

function AtomSlot({
  name,
  children,
}: {
  name: (typeof galleryUiAtoms)[number] | (typeof galleryBlocks)[number];
  children: React.ReactNode;
}) {
  return <div data-demo-atom={name}>{children}</div>;
}

export function GalleryControls() {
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
          Every UI atom and block from the registry — expand this section when
          you add surface area. Inventory: {galleryUiAtoms.length} atoms ·{" "}
          {galleryBlocks.length} blocks.
        </p>
      </div>

      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Button · toggle · kbd</h3>
          <div className="flex flex-wrap items-center gap-2">
            <AtomSlot name="button">
              <div className="flex flex-wrap gap-2">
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
              </div>
            </AtomSlot>
            <AtomSlot name="toggle">
              <Toggle size="sm" defaultPressed>
                Hold
              </Toggle>
            </AtomSlot>
            <AtomSlot name="kbd">
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </AtomSlot>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Label · field · input · select · textarea</h3>
          <AtomSlot name="label">
            <Label variant="signal">Signal label</Label>
          </AtomSlot>
          <div className="grid max-w-xl gap-4 sm:grid-cols-2">
            <AtomSlot name="field">
              <AtomSlot name="input">
                <Field>
                  <FieldLabel htmlFor="gallery-channel">Channel</FieldLabel>
                  <Input id="gallery-channel" defaultValue="CH-A · -12.4 dB" />
                  <FieldDescription>Mono dense input</FieldDescription>
                </Field>
              </AtomSlot>
            </AtomSlot>
            <AtomSlot name="select">
              <Field>
                <FieldLabel htmlFor="gallery-mode">Mode</FieldLabel>
                <Select id="gallery-mode" defaultValue="hold">
                  <option value="hold">Hold</option>
                  <option value="stream">Stream</option>
                </Select>
              </Field>
            </AtomSlot>
            <AtomSlot name="textarea">
              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="gallery-notes">Notes</FieldLabel>
                <Textarea
                  id="gallery-notes"
                  rows={3}
                  defaultValue="Capture window · 00:12:04"
                />
              </Field>
            </AtomSlot>
          </div>
          <AtomSlot name="badge">
            <div className="flex flex-wrap gap-2">
              <Badge>Idle</Badge>
              <Badge variant="success">Lock</Badge>
              <Badge variant="warning">Warn</Badge>
              <Badge variant="destructive">Fault</Badge>
            </div>
          </AtomSlot>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Icons · Terminus glyphs</h3>
          <AtomSlot name="icon">
            <div className="flex flex-col gap-2">
              <p className={hciCaptionClass}>
                Sparingly — Terminus Unicode only, never Lucide/SVG pictograms
              </p>
              <div className="flex flex-wrap items-center gap-3 font-mono text-sm text-foreground">
                {(
                  Object.keys(cockpitGlyphs) as Array<keyof typeof cockpitGlyphs>
                ).map((name) => (
                  <span key={name} className="inline-flex items-center gap-1">
                    <Icon name={name} />
                    <span className="text-muted-foreground">{name}</span>
                  </span>
                ))}
              </div>
            </div>
          </AtomSlot>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Checkbox · radio · switch</h3>
          <div className="flex flex-wrap items-center gap-6">
            <AtomSlot name="checkbox">
              <label className={`flex items-center gap-2 ${hciCaptionClass}`}>
                <Checkbox defaultChecked />
                Sync lock
              </label>
            </AtomSlot>
            <AtomSlot name="radio-group">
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
            </AtomSlot>
            <AtomSlot name="switch">
              <label className={`flex items-center gap-2 ${hciCaptionClass}`}>
                <Switch defaultChecked />
                Armed
              </label>
            </AtomSlot>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Tabs · progress · avatar · skeleton</h3>
          <AtomSlot name="tabs">
            <Tabs defaultValue="hold">
              <TabsList>
                <TabsTrigger value="hold">Hold</TabsTrigger>
                <TabsTrigger value="stream">Stream</TabsTrigger>
                <TabsTrigger value="arm">Arm</TabsTrigger>
              </TabsList>
              <TabsContent value="hold" className="pt-2">
                <AtomSlot name="progress">
                  <Progress value={72} className="max-w-xs" />
                </AtomSlot>
              </TabsContent>
              <TabsContent value="stream" className="pt-2">
                <Progress value={94} className="max-w-xs" />
              </TabsContent>
              <TabsContent value="arm" className="pt-2">
                <Progress value={38} className="max-w-xs" />
              </TabsContent>
            </Tabs>
          </AtomSlot>
          <div className="flex items-center gap-3 pt-1">
            <AtomSlot name="avatar">
              <Avatar>
                <AvatarFallback>EG</AvatarFallback>
              </Avatar>
            </AtomSlot>
            <AtomSlot name="skeleton">
              <Skeleton className="h-3 w-32" />
            </AtomSlot>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Card · separator · collapsible</h3>
          <AtomSlot name="card">
            <Card className="max-w-md">
              <CardHeader>
                <CardTitle>Session card</CardTitle>
                <CardDescription>Borderless by default — type first</CardDescription>
              </CardHeader>
              <CardContent>
                <p className={hciCaptionClass}>Frames · 128 · Mode · HOLD</p>
              </CardContent>
              <AtomSlot name="separator">
                <Separator className="my-2" />
              </AtomSlot>
              <CardFooter className="gap-2">
                <Button size="sm" variant="primary">
                  Open
                </Button>
                <Button size="sm" variant="ghost">
                  Dismiss
                </Button>
              </CardFooter>
            </Card>
          </AtomSlot>
          <AtomSlot name="collapsible">
            <Collapsible className="max-w-md border border-border">
              <CollapsibleTrigger className="px-3 py-2">
                Collapsible · channel detail
              </CollapsibleTrigger>
              <CollapsibleContent className="border-t border-border px-3 py-2">
                <p className={hciCaptionClass}>
                  CH-A · -12.4 dB · lock · strip 04
                </p>
              </CollapsibleContent>
            </Collapsible>
          </AtomSlot>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Breadcrumb · table</h3>
          <AtomSlot name="breadcrumb">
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
          </AtomSlot>
          <AtomSlot name="table">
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
          </AtomSlot>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Alert · dialog · tooltip · empty</h3>
          <AtomSlot name="alert">
            <Alert variant="warning" className="max-w-lg">
              <AlertTitle>Thermal warn</AlertTitle>
              <AlertDescription>
                Channel C approaching limit · 38°
              </AlertDescription>
            </Alert>
          </AtomSlot>
          <div className="flex flex-wrap items-center gap-2">
            <AtomSlot name="dialog">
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
            </AtomSlot>
            <AtomSlot name="tooltip">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger render={<Button size="sm" variant="ghost" />}>
                    Hover tip
                  </TooltipTrigger>
                  <TooltipContent>Sync lock · 94</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </AtomSlot>
          </div>
          <AtomSlot name="empty">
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
          </AtomSlot>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Chart frame · legend</h3>
          <AtomSlot name="chart">
            <ChartFrame className="max-w-md gap-3">
              <ChartTitle>Series tokens</ChartTitle>
              <ChartLegend
                items={[
                  { label: "Lime", series: 0 },
                  { label: "Cyan", series: 1 },
                  { label: "Amber", series: 2 },
                  { label: "Red", series: 3 },
                  { label: "Magenta", series: 4 },
                ]}
              />
            </ChartFrame>
          </AtomSlot>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className={hciLabelClass}>Demo strip · block</h3>
          <AtomSlot name="demo-strip">
            <DemoStrip />
          </AtomSlot>
        </div>
      </div>
    </section>
  );
}
