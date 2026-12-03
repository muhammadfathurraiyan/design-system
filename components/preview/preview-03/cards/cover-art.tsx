import { SkeuoButton } from "@/components/ui/skeuo/button";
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
      <CardContent className="flex flex-col gap-3">
        <SkeuoLabel className="text-center text-xs font-normal tracking-wider">
          Cover Art
        </SkeuoLabel>
        <Item className="aspect-square" variant="outline">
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
      <CardFooter className="flex-col gap-2">
        <SkeuoButton
          className="w-full bg-muted"
          render={<label htmlFor="cover-art" className="cursor-pointer" />}
          nativeButton={false}
        >
          Upload Artwork
        </SkeuoButton>
        <CardDescription className="text-center text-xs">
          Minimum 3000 × 3000px
          <br />
          JPEG or PNG only
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
