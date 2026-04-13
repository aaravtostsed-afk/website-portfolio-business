import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import type { Listing, ListingInput } from "../types";

interface ListingFormProps {
  initialValues?: Listing;
  isPending: boolean;
  onSubmit: (input: ListingInput) => void;
  onCancel: () => void;
}

function isValidUrl(value: string): boolean {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export function ListingForm({
  initialValues,
  isPending,
  onSubmit,
  onCancel,
}: ListingFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [url, setUrl] = useState(initialValues?.url ?? "");
  const [description, setDescription] = useState(
    initialValues?.description ?? "",
  );
  const [isSponsored, setIsSponsored] = useState(
    initialValues?.isSponsored ?? false,
  );
  const [isPremium, setIsPremium] = useState(initialValues?.isPremium ?? false);
  const [urlError, setUrlError] = useState("");
  const [titleError, setTitleError] = useState("");

  function handleUrlBlur() {
    if (url && !isValidUrl(url)) {
      setUrlError("Please enter a valid URL (e.g. https://example.com)");
    } else {
      setUrlError("");
    }
  }

  function handleTitleBlur() {
    if (!title.trim()) {
      setTitleError("Title is required");
    } else {
      setTitleError("");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let valid = true;
    if (!title.trim()) {
      setTitleError("Title is required");
      valid = false;
    }
    if (!url || !isValidUrl(url)) {
      setUrlError("Please enter a valid URL (e.g. https://example.com)");
      valid = false;
    }
    if (!valid) return;
    onSubmit({
      title: title.trim(),
      url: url.trim(),
      description: description.trim(),
      isSponsored,
      isPremium,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="listing-title">
          Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id="listing-title"
          data-ocid="listing-form-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleTitleBlur}
          placeholder="e.g. My Awesome Website"
          disabled={isPending}
        />
        {titleError && <p className="text-xs text-destructive">{titleError}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="listing-url">
          URL <span className="text-destructive">*</span>
        </Label>
        <Input
          id="listing-url"
          data-ocid="listing-form-url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onBlur={handleUrlBlur}
          placeholder="https://example.com"
          disabled={isPending}
        />
        {urlError && <p className="text-xs text-destructive">{urlError}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="listing-description">Description</Label>
        <Textarea
          id="listing-description"
          data-ocid="listing-form-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief description of your website..."
          rows={3}
          disabled={isPending}
        />
      </div>

      <div className="flex gap-8">
        <div className="flex items-center gap-3">
          <Switch
            id="listing-sponsored"
            data-ocid="listing-form-sponsored"
            checked={isSponsored}
            onCheckedChange={setIsSponsored}
            disabled={isPending}
          />
          <Label htmlFor="listing-sponsored" className="cursor-pointer">
            Sponsored
          </Label>
        </div>
        <div className="flex items-center gap-3">
          <Switch
            id="listing-premium"
            data-ocid="listing-form-premium"
            checked={isPremium}
            onCheckedChange={setIsPremium}
            disabled={isPending}
          />
          <Label htmlFor="listing-premium" className="cursor-pointer">
            Premium
          </Label>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          data-ocid="listing-form-submit"
          disabled={isPending}
          className="flex-1"
        >
          {isPending
            ? "Saving…"
            : initialValues
              ? "Save Changes"
              : "Add Listing"}
        </Button>
        <Button
          type="button"
          variant="outline"
          data-ocid="listing-form-cancel"
          onClick={onCancel}
          disabled={isPending}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
