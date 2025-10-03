import { IconCloud } from '@/components/magicui/icon-cloud';
import { Icons } from '@/lib/constants';

export function IconCloudDemo() {
  return (
    <div className="relative flex size-full max-w-lg items-center justify-center overflow-hidden rounded-lg border bg-background px-20 pb-20 pt-8">
      <IconCloud
        icons={[
          <Icons.gitHub key="github" />,
          <Icons.notion key="notion" />,
          <Icons.openai key="openai" />,
          <Icons.googleDrive key="gdrive" />,
          <Icons.whatsapp key="whatsapp" />,
          <Icons.gitHub key="github2" />,
          <Icons.notion key="notion2" />,
          <Icons.openai key="openai2" />,
          <Icons.googleDrive key="gdrive2" />,
          <Icons.whatsapp key="whatsapp2" />,
          <Icons.gitHub key="github3" />,
          <Icons.notion key="notion3" />,
          <Icons.openai key="openai3" />,
          <Icons.googleDrive key="gdrive3" />,
          <Icons.whatsapp key="whatsapp3" />,
          <Icons.gitHub key="github4" />,
          <Icons.notion key="notion4" />,
          <Icons.openai key="openai4" />,
          <Icons.googleDrive key="gdrive4" />,
          <Icons.whatsapp key="whatsapp4" />,
          <Icons.notion key="notion5" />,
          <Icons.openai key="openai5" />,
          <Icons.googleDrive key="gdrive5" />,
          <Icons.whatsapp key="whatsapp5" />,
        ]}
      />
    </div>
  );
}
