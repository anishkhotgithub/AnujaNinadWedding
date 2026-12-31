"use client";

import { MessagePage } from "@/components/sections/MessagePage";
import { buttonClass } from "@/components/ui/Button";
import { wedding } from "@/config/wedding";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  const { title, text, button } = wedding.copy.error;
  return (
    <MessagePage title={title} text={text} lit={false}>
      <button type="button" onClick={() => retry()} className={buttonClass("brass")}>
        {button}
      </button>
    </MessagePage>
  );
}
