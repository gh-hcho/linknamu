import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

// 와이어프레임(wireframe.png) 구성:
// 상단 - 원형 프로필 사진, 이름, 한 줄 소개
// 하단 - 링크 카드 목록(세로 배치)
export default function Home() {
  return (
    <main className="flex flex-1 justify-center bg-emerald-50/60 px-5 py-14 sm:py-20">
      <div className="w-full max-w-md">
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          imageUrl={profile.imageUrl}
        />

        <nav aria-label="링크 목록" className="mt-10">
          <ul className="flex flex-col gap-6">
            {profile.links.map((link) => (
              <li key={link.id}>
                <LinkCard title={link.title} url={link.url} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
