import { Newspaper, SearchX } from 'lucide-react';

import { StatusMessage } from '@/components/feedback/status-message';
import { PRIMARY_BUTTON_CLASS } from '@/components/ui/button-styles';

export function NoPostsYet(): React.JSX.Element {
  return (
    <StatusMessage
      icon={Newspaper}
      headingLevel="h2"
      title="No posts yet"
      description="Our first articles are on the way. Please check back soon."
    />
  );
}

interface INoMatchingPostsProps {
  readonly search: string;
  readonly onClearSearch: () => void;
}

export function NoMatchingPosts({
  search,
  onClearSearch,
}: INoMatchingPostsProps): React.JSX.Element {
  return (
    <StatusMessage
      icon={SearchX}
      headingLevel="h2"
      title="No matching posts"
      description={`Nothing matches “${search}”. Try a different word.`}
    >
      <button type="button" onClick={onClearSearch} className={PRIMARY_BUTTON_CLASS}>
        Show all posts
      </button>
    </StatusMessage>
  );
}
