import { Star, Pencil, Trash2, Upload, ImagePlus } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import SEO from "@/components/SEO";

type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string; // ISO
  avatar?: string;
};

const seedReviews: Review[] = [
  { id: "s1", name: "Priya S.", rating: 5, text: "Delicious pasta and a great atmosphere. Highly recommend.", date: new Date(Date.now() - 14 * 86400000).toISOString() },
  { id: "s2", name: "Rajesh K.", rating: 4, text: "Affordable pricing and tasty fried rice. Will come back!", date: new Date(Date.now() - 30 * 86400000).toISOString() },
  { id: "s3", name: "Meena R.", rating: 5, text: "Love the coffee here. Clean place, friendly staff. Highly recommend.", date: new Date(Date.now() - 21 * 86400000).toISOString() },
  { id: "s4", name: "Arun V.", rating: 4, text: "Great food for the price. The bread omelette is a must-try.", date: new Date(Date.now() - 30 * 86400000).toISOString() },
  { id: "s5", name: "Lakshmi D.", rating: 5, text: "Fresh, flavorful, and always satisfying.", date: new Date(Date.now() - 60 * 86400000).toISOString() },
  { id: "s6", name: "Sanjay M.", rating: 4, text: "Nice spot for a quick bite and a relaxed meal.", date: new Date(Date.now() - 30 * 86400000).toISOString() },
];

const STORAGE_KEY = "mufasa_reviews_v1";

const formatDateTime = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

const MAX_AVATAR_BYTES = 1.5 * 1024 * 1024; // 1.5 MB

const fileToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const StarRating = ({ rating, interactive, onChange }: { rating: number; interactive?: boolean; onChange?: (r: number) => void }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star
        key={s}
        className={`h-4 w-4 ${s <= rating ? "text-accent fill-accent" : "text-border"} ${interactive ? "cursor-pointer hover:scale-110 transition-transform" : ""}`}
        onClick={() => interactive && onChange?.(s)}
      />
    ))}
  </div>
);

const ReviewsPage = () => {
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>(() => {
    if (typeof window === "undefined") return seedReviews;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Review[]) : seedReviews;
    } catch {
      return seedReviews;
    }
  });
  const [form, setForm] = useState<{ name: string; rating: number; text: string; avatar?: string }>({
    name: "",
    rating: 5,
    text: "",
    avatar: undefined,
  });
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [editDraft, setEditDraft] = useState<{ name: string; rating: number; text: string; avatar?: string }>({
    name: "",
    rating: 5,
    text: "",
    avatar: undefined,
  });
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const newAvatarInput = useRef<HTMLInputElement>(null);
  const editAvatarInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      /* ignore */
    }
  }, [reviews]);

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  const handleAvatarPick = async (
    file: File | undefined,
    apply: (url: string) => void,
  ) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({ title: "Please choose an image file", variant: "destructive" });
      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      toast({ title: "Image too large (max 1.5 MB)", variant: "destructive" });
      return;
    }
    try {
      const url = await fileToDataUrl(file);
      apply(url);
    } catch {
      toast({ title: "Could not read image", variant: "destructive" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim().slice(0, 100);
    const text = form.text.trim().slice(0, 500);
    if (!name || !text) {
      toast({ title: "Please fill in your name and review", variant: "destructive" });
      return;
    }
    const newReview: Review = {
      id: `r_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name,
      rating: form.rating,
      text,
      date: new Date().toISOString(),
      avatar: form.avatar,
    };
    setReviews((prev) => [newReview, ...prev]);
    toast({ title: "Thank you for your review! ⭐" });
    setForm({ name: "", rating: 5, text: "", avatar: undefined });
    if (newAvatarInput.current) newAvatarInput.current.value = "";
  };

  const startEdit = (r: Review) => {
    setEditingReview(r);
    setEditDraft({ name: r.name, rating: r.rating, text: r.text, avatar: r.avatar });
  };

  const saveEdit = () => {
    if (!editingReview) return;
    const name = editDraft.name.trim().slice(0, 100);
    const text = editDraft.text.trim().slice(0, 500);
    if (!name || !text) {
      toast({ title: "Name and review cannot be empty", variant: "destructive" });
      return;
    }
    setReviews((prev) =>
      prev.map((r) =>
        r.id === editingReview.id
          ? { ...r, name, text, rating: editDraft.rating, avatar: editDraft.avatar }
          : r,
      ),
    );
    setEditingReview(null);
    toast({ title: "Review updated ✅" });
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    if (editingReview?.id === id) setEditingReview(null);
    setDeletingId(null);
    toast({ title: "Review deleted" });
  };

  return (
    <div className="container py-12 max-w-4xl">
      <SEO
        title="Customer Reviews — Mufasa Food"
        description="Read guest reviews and share your experience with Mufasa Food."
        path="/reviews"
      />
      <h1 className="text-4xl font-display font-bold text-center mb-3">Customer Reviews</h1>
      <div className="flex items-center justify-center gap-2 mb-10">
        <StarRating rating={Math.round(avg)} />
        <span className="font-semibold text-foreground">{avg.toFixed(1)}</span>
        <span className="text-muted-foreground">· {reviews.length} review{reviews.length === 1 ? "" : "s"}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        {reviews.length === 0 && (
          <div className="md:col-span-2 text-center text-muted-foreground py-10 border border-dashed border-border rounded-xl">
            No reviews yet. Be the first to leave one!
          </div>
        )}
        {reviews.map((r) => (
            <div
              key={r.id}
              className="group p-5 rounded-xl bg-card border border-border hover:shadow-md transition-shadow animate-in fade-in slide-in-from-bottom-2"
            >
              <div className="flex items-start gap-3 mb-3">
                {r.avatar ? (
                  <img src={r.avatar} alt={r.name} className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-gradient-warm text-primary-foreground flex items-center justify-center font-semibold text-sm shrink-0">
                    {initials(r.name) || "?"}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-foreground truncate">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{formatDateTime(r.date)}</div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                  <Button size="icon" variant="ghost" onClick={() => startEdit(r)} aria-label="Edit review">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => setDeletingId(r.id)} aria-label="Delete review">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
              <StarRating rating={r.rating} />
              <p className="text-sm text-muted-foreground mt-2 whitespace-pre-wrap break-words">{r.text}</p>
            </div>
        ))}
      </div>

      <div className="bg-card rounded-2xl border border-border p-6">
        <h2 className="text-2xl font-display font-bold mb-4">Leave a Review</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full overflow-hidden border border-border bg-muted flex items-center justify-center shrink-0">
              {form.avatar ? (
                <img src={form.avatar} alt="Your profile" className="h-full w-full object-cover" />
              ) : (
                <ImagePlus className="h-6 w-6 text-muted-foreground" />
              )}
            </div>
            <div className="flex flex-col gap-2">
              <input
                ref={newAvatarInput}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleAvatarPick(e.target.files?.[0], (url) => setForm((f) => ({ ...f, avatar: url })))
                }
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => newAvatarInput.current?.click()}
              >
                <Upload className="h-4 w-4" /> {form.avatar ? "Change photo" : "Upload photo (optional)"}
              </Button>
              {form.avatar && (
                <button
                  type="button"
                  className="text-xs text-muted-foreground hover:text-destructive text-left"
                  onClick={() => {
                    setForm((f) => ({ ...f, avatar: undefined }));
                    if (newAvatarInput.current) newAvatarInput.current.value = "";
                  }}
                >
                  Remove photo
                </button>
              )}
            </div>
          </div>
          <Input
            aria-label="Your name"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            maxLength={100}
          />
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Rating</label>
            <StarRating rating={form.rating} interactive onChange={(r) => setForm({ ...form, rating: r })} />
          </div>
          <Textarea
            aria-label="Your review"
            placeholder="Write your review..."
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
            rows={3}
            maxLength={500}
          />
          <Button variant="hero" size="lg" type="submit" className="w-full sm:w-auto">
            Final Submit
          </Button>
        </form>
      </div>

      {/* Edit dialog */}
      <Dialog open={!!editingReview} onOpenChange={(open) => !open && setEditingReview(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Edit Review</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full overflow-hidden border border-border bg-muted flex items-center justify-center shrink-0">
                {editDraft.avatar ? (
                  <img src={editDraft.avatar} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-sm font-semibold text-muted-foreground">
                    {initials(editDraft.name) || "?"}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <input
                  ref={editAvatarInput}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleAvatarPick(e.target.files?.[0], (url) =>
                      setEditDraft((d) => ({ ...d, avatar: url })),
                    )
                  }
                />
                <Button type="button" variant="outline" size="sm" onClick={() => editAvatarInput.current?.click()}>
                  <Upload className="h-4 w-4" /> {editDraft.avatar ? "Change photo" : "Upload photo"}
                </Button>
                {editDraft.avatar && (
                  <button
                    type="button"
                    className="text-xs text-muted-foreground hover:text-destructive text-left"
                    onClick={() => {
                      setEditDraft((d) => ({ ...d, avatar: undefined }));
                      if (editAvatarInput.current) editAvatarInput.current.value = "";
                    }}
                  >
                    Remove photo
                  </button>
                )}
              </div>
            </div>
            <Input
              aria-label="Your name"
              placeholder="Your Name"
              value={editDraft.name}
              onChange={(e) => setEditDraft({ ...editDraft, name: e.target.value })}
              maxLength={100}
            />
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Rating</label>
              <StarRating
                rating={editDraft.rating}
                interactive
                onChange={(r) => setEditDraft({ ...editDraft, rating: r })}
              />
            </div>
            <Textarea
              aria-label="Your review"
              value={editDraft.text}
              onChange={(e) => setEditDraft({ ...editDraft, text: e.target.value })}
              rows={4}
              maxLength={500}
            />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="button" variant="hero" onClick={saveEdit}>
              Final Submit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deletingId} onOpenChange={(open) => !open && setDeletingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this review?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The review will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingId && deleteReview(deletingId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ReviewsPage;
