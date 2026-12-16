import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Tag } from 'lucide-react';
import { SEO } from '@/lib/seo';
import { getAllArticles, getArticlesByTag } from '@/data/articles';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const Articles: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('');
  const articles = selectedTag ? getArticlesByTag(selectedTag) : getAllArticles();
  
  // Get all unique tags
  const tagCounts = new Map<string, number>();
  getAllArticles().forEach(a => a.tags.forEach(t => tagCounts.set(t, (tagCounts.get(t) || 0) + 1)));
  // Most used topics first, capped so the filter bar stays readable.
  const allTags = Array.from(tagCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([t]) => t);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <SEO 
        title="Articles | Summit Voice AI, a division of Summit Systems"
        description="Plain-language articles for roofing and home service owners on missed calls, voice AI receptionists, follow-up, reviews, SEO, websites and estimating."
        canonical="/articles"
        keywords={["voice ai articles", "industry reports", "service business insights", "AI statistics", "lead generation"]}
      />
      
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container mx-auto px-4 pb-12 pt-28">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Articles
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Plain-language reads for roofing and home service owners on missed calls, follow-up and leads that go cold.</p>
          </div>

          {/* Tag Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 justify-center">
              <Button
                variant={selectedTag === '' ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTag('')}
                className="mb-2"
              >
                All Articles
              </Button>
              {allTags.map(tag => (
                <Button
                  key={tag}
                  variant={selectedTag === tag ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTag(tag)}
                  className="mb-2 capitalize"
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </Button>
              ))}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {articles.map((article) => (
              <Card key={article.slug} className="glass card-hover-lift group h-full flex flex-col">
                {article.thumbnail && (
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={article.thumbnail}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <CardHeader className="flex-grow">
                  <CardTitle className="line-clamp-3 font-display leading-snug group-hover:text-primary transition-colors">
                    {article.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {article.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4 mr-1" />
                    {formatDate(article.published_at)}{article.read_time ? ` · ${article.read_time} min read` : ''}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {article.tags.slice(0, 3).map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs capitalize">
                        {tag}
                      </Badge>
                    ))}
                    {article.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{article.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link to={`/articles/${article.slug}`}>
                      Read Article
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Global CTA Section */}
          <div className="bg-gradient-to-r from-primary to-primary/90 rounded-xl p-8 md:p-12 text-center text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Find out where you are losing jobs.
            </h2>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Book a 30 minute call. We look at how your calls and leads are handled today and tell you what we would fix first.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-3"
            >
              <a
                href="/book"
                className="inline-flex items-center"
              >
                Book a 30 minute call
              </a>
            </Button>
          </div>
        </div>
      </main>
    </>
  );
};

export default Articles;