import { useEffect, useRef } from "react";

function ShootingStars() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let stars = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    class ShootingStar {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width * 1.4 + canvas.width * 0.1;
        this.y = -20;
        this.len = Math.random() * 100 + 50;
        this.speed = Math.random() * 8 + 5;
        this.opacity = Math.random() * 0.6 + 0.4;
        this.angle = (Math.PI / 4) + (Math.random() * 0.4 - 0.2);
        this.life = 0;
        this.maxLife = Math.random() * 60 + 40;
        this.active = true;
      }
      update() {
        this.x -= Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.life++;

        // Fade out near end of life
        if (this.life > this.maxLife * 0.7) {
          this.opacity *= 0.96;
        }

        if (
          this.y > canvas.height + 50 ||
          this.x < -150 ||
          this.life > this.maxLife ||
          this.opacity < 0.01
        ) {
          this.active = false;
        }
      }
      draw(ctx) {
        const tailX = this.x + Math.cos(this.angle) * this.len;
        const tailY = this.y - Math.sin(this.angle) * this.len;

        // Gradient tail
        const gradient = ctx.createLinearGradient(this.x, this.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(0, 255, 136, ${this.opacity})`);
        gradient.addColorStop(0.2, `rgba(0, 255, 136, ${this.opacity * 0.6})`);
        gradient.addColorStop(0.5, `rgba(0, 255, 136, ${this.opacity * 0.2})`);
        gradient.addColorStop(1, "rgba(0, 255, 136, 0)");

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright glowing head
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();

        // Soft glow around head
        const glowGradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, 6
        );
        glowGradient.addColorStop(0, `rgba(0, 255, 136, ${this.opacity * 0.4})`);
        glowGradient.addColorStop(1, "rgba(0, 255, 136, 0)");
        ctx.beginPath();
        ctx.arc(this.x, this.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = glowGradient;
        ctx.fill();
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // ~2% chance per frame to spawn a new star, max 4 active
      if (Math.random() < 0.018 && stars.length < 4) {
        stars.push(new ShootingStar());
      }

      stars = stars.filter((s) => s.active);
      stars.forEach((s) => {
        s.update();
        s.draw(ctx);
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}

export default ShootingStars;
