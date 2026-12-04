import { Field, FieldGroup, FieldLabel } from "@/components/ui/skeuo/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/skeuo/input-group";
import { Button } from "@/components/ui/skeuo/button";
import { SkeuoLabel } from "@/components/ui/skeuo/label";
import { RiAddCircleLine, RiCameraLine, RiCloudLine, RiGlobalLine } from "@remixicon/react"

export function SocialLinks() {
  return (
    <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col gap-3 rounded-lg p-4">
      <SkeuoLabel>Social Links</SkeuoLabel>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="spotify-url">Spotify Artist URL</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <RiAddCircleLine />
            </InputGroupAddon>
            <InputGroupInput
              id="spotify-url"
              defaultValue="spotify.com/artist/3j...2k"
            />
          </InputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="instagram-handle">Instagram Handle</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <RiCameraLine />
            </InputGroupAddon>
            <InputGroupInput
              id="instagram-handle"
              defaultValue="@muhammadfathurraiyan"
            />
          </InputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="soundcloud-url">SoundCloud URL</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <RiCloudLine />
            </InputGroupAddon>
            <InputGroupInput
              id="soundcloud-url"
              placeholder="soundcloud.com/username"
            />
          </InputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="website-url">Website</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <RiGlobalLine />
            </InputGroupAddon>
            <InputGroupInput
              id="website-url"
              placeholder="https://yoursite.com"
            />
          </InputGroup>
        </Field>
      </FieldGroup>
      <div className="flex justify-end gap-2">
        <Button className="border border-input">
          Discard
        </Button>
        <Button className="">Save Changes</Button>
      </div>
    </div>
  )
}
