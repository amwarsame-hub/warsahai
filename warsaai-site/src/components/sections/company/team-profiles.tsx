import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { team } from "@/data/team";
import { appConfig } from "@/utils/app-config";
import { GraduationCap } from "lucide-react";

const TeamProfiles = () => (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="team">
        <Container className="space-y-10">
            <AnimateOnView once blur>
                <h2 className="h2 text-foreground">Meet the team</h2>
            </AnimateOnView>

            {team.map((member) => (
                <AnimateOnView key={member.name} once y={40}>
                    <Card className="rounded-lg p-6 md:p-8">
                        <CardContent className="grid items-start gap-8 md:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
                            <img
                                src={member.photo}
                                alt={`${member.name}, ${member.role} at ${appConfig.name}`}
                                className="aspect-[4/5] w-full max-w-[220px] rounded-lg object-cover object-top"
                                loading="lazy"
                            />
                            <div>
                                <Badge className="mb-2">{member.role}</Badge>
                                <h3 className="h3 text-foreground">{member.name}</h3>
                                <p className="mt-2 mb-5 text-muted-foreground">{member.tagline}</p>
                                <div className="space-y-4 text-card-foreground">
                                    {member.bio.map((paragraph) => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}
                                </div>

                                <ul className="mt-6 flex flex-wrap gap-2">
                                    {member.skills.map((skill) => (
                                        <li
                                            key={skill}
                                            className="inline-flex items-center rounded-full bg-brand-sky/40 px-3 py-1 text-sm font-medium text-primary"
                                        >
                                            {skill}
                                        </li>
                                    ))}
                                </ul>

                                <ul className="mt-6 space-y-3">
                                    {member.education.map((item) => (
                                        <li key={item.qualification} className="flex items-start gap-3">
                                            <GraduationCap className="mt-0.5 size-5 shrink-0 text-primary" />
                                            <div className="text-sm">
                                                <p className="font-medium text-foreground">{item.qualification}</p>
                                                <p className="text-muted-foreground">{item.institution}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </AnimateOnView>
            ))}
        </Container>
    </section>
);

export default TeamProfiles;
