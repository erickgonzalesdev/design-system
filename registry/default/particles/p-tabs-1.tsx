"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs";

export default function Particle() {
  return (
    <Tabs defaultValue="hold">
      <TabsList>
        <TabsTrigger value="hold">Hold</TabsTrigger>
        <TabsTrigger value="stream">Stream</TabsTrigger>
        <TabsTrigger value="arm">Arm</TabsTrigger>
      </TabsList>
      <TabsContent value="hold">
        <p className="font-mono text-xs uppercase tracking-button text-muted-foreground">
          Hold mode · buffered capture
        </p>
      </TabsContent>
      <TabsContent value="stream">
        <p className="font-mono text-xs uppercase tracking-button text-muted-foreground">
          Stream mode · continuous out
        </p>
      </TabsContent>
      <TabsContent value="arm">
        <p className="font-mono text-xs uppercase tracking-button text-muted-foreground">
          Arm · wait for trigger
        </p>
      </TabsContent>
    </Tabs>
  );
}
