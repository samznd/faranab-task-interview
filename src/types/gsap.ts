export interface IGsapAnimation {
    method: 'fromTo' | 'from' | 'to';
    selector: gsap.TweenTarget;
    from: gsap.TweenVars;
    to?: gsap.TweenVars;
}