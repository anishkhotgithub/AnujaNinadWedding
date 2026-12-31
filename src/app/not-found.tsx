import Link from "next/link";
import { MessagePage } from "@/components/sections/MessagePage";
import { buttonClass } from "@/components/ui/Button";
import { wedding } from "@/config/wedding";

export default function NotFound() {
  const { title, text, button } = wedding.copy.notFound;
  return (
    <MessagePage title={title} text={text} lit>
      <Link href="/" className={buttonClass("brass")}>
        {button}
      </Link>
    </MessagePage>
  );
}
