import { Button } from "@/components/ui/skeuo/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
} from "@/components/ui/skeuo/card";
import { Item } from "@/components/ui/skeuo/item";
import { SkeuoLabel } from "@/components/ui/skeuo/label";
import { RiImageLine } from "@remixicon/react";

export function CoverArt() {
  return (
    <Card>
      <CardContent>
        <SkeuoLabel>Cover Art</SkeuoLabel>
        <Item variant="outline">
          <label
            htmlFor="cover-art"
            className="flex size-full cursor-pointer items-center justify-center"
          >
            <RiImageLine className="text-muted-foreground/50 size-10" />
          </label>
        </Item>
        <input
          id="cover-art"
          type="file"
          accept="image/jpeg,image/png"
          className="sr-only"
        />
      </CardContent>
      <CardFooter>
        <Button
          variant="secondary"
          render={<label htmlFor="cover-art" className="cursor-pointer" />}
          nativeButton={false}
        >
          Upload Artwork
        </Button>
        <CardDescription>
          Minimum 3000 × 3000px
          <br />
          JPEG or PNG only
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
