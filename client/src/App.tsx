import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CustomCursor } from "@/components/CustomCursor";
import HomeFlip from "@/pages/HomeFlip";
import Fashion from "@/pages/Fashion";
import Beauty from "@/pages/Beauty";
import Life from "@/pages/Life";
import Culture from "@/pages/Culture";
import Video from "@/pages/Video";
import ArticleDetail from "@/pages/ArticleDetail";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomeFlip} />
      <Route path="/fashion" component={Fashion} />
      <Route path="/fashion/:subcategory" component={Fashion} />
      <Route path="/fashion/article/:slug" component={ArticleDetail} />
      <Route path="/beauty" component={Beauty} />
      <Route path="/beauty/:subcategory" component={Beauty} />
      <Route path="/beauty/article/:slug" component={ArticleDetail} />
      <Route path="/life" component={Life} />
      <Route path="/life/:subcategory" component={Life} />
      <Route path="/life/article/:slug" component={ArticleDetail} />
      <Route path="/culture" component={Culture} />
      <Route path="/culture/:subcategory" component={Culture} />
      <Route path="/culture/article/:slug" component={ArticleDetail} />
      <Route path="/video" component={Video} />
      <Route path="/video/:slug" component={ArticleDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CustomCursor />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;