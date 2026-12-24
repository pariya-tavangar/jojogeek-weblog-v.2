from django.shortcuts import render, get_object_or_404
from .models import Post, Category, JournalEntry


def home(request):
    published = Post.objects.filter(
        status=Post.Status.PUBLISHED
    ).select_related("author", "category")

    featured_post = published.filter(
        is_featured=True
    ).order_by("-created_at", "-pk").first()

    posts = published.filter(is_featured=False)
    entries = JournalEntry.objects.order_by("-entry_date", "-pk")[:3]

    return render(request, "blog/home.html", {
        "featured_post": featured_post,
        "posts": posts,"entries": entries,
    })


def archives(request):
    published = Post.objects.filter(
        status=Post.Status.PUBLISHED
    ).select_related("author", "category")

    total_posts = published.count()

    featured_post = published.filter(
        is_featured=True
    ).order_by("-created_at", "-pk").first()

    posts = published.order_by("-created_at", "-pk")
    if featured_post:
        posts = posts.exclude(pk=featured_post.pk)

    return render(request, "blog/archives.html", {
        "featured_post": featured_post,
        "posts": posts,
        "total_posts": total_posts,
    })


def categories(request):
    categories = Category.objects.all().prefetch_related("posts")

    return render(
        request,
        "blog/categories.html",
        {"categories": categories}
    )


def post_detail(request, slug):
    post = get_object_or_404(
        Post,
        slug=slug,
        status=Post.Status.PUBLISHED,
    )
    return render(request, "blog/post_detail.html", {"post": post})


def journal(request):
    entries = JournalEntry.objects.all()
    return render(request, "blog/journal.html", {"entries": entries})
