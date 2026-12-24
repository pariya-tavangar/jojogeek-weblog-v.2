from django.shortcuts import render, get_object_or_404
from .models import Post, Category


def home(request):
    published = Post.objects.filter(
        status=Post.Status.PUBLISHED
    ).select_related("author", "category")

    featured_post = published.filter(
        is_featured=True
    ).order_by("-created_at", "-pk").first()

    posts = published.filter(is_featured=False)

    return render(request, "blog/home.html", {
        "featured_post": featured_post,
        "posts": posts,
    })

def archives(request):
    posts = Post.objects.filter(status=Post.Status.PUBLISHED)
    return render(request, "blog/archives.html", {"posts": posts})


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