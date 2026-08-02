import os

filepath = "src/app/services/ai-development/ai-product-development/page.js"

with open(filepath, "r") as f:
    content = f.read()

# 1. Update Testimonial: Bhavya's details
content = content.replace("Bhavya_pilliboina.jpg", "bhavya.png")
content = content.replace("Project Manager", "HR Manager", 1)  # Only the first one which is Bhavya's role

# 2. Update AI Experts section avatars (Backed by 50+ devs)
# It currently has 5 pravatar images. We will replace them with team members.
team_imgs = [
    ("/assets/img/team/mohan.png", "bg-warning bg-opacity-25"),
    ("/assets/img/team/neharika.png", "bg-info bg-opacity-25"),
    ("/assets/img/team/vamsi-new-tall.png", "bg-danger bg-opacity-25"),
    ("/assets/img/team/PavanT.png", "bg-success bg-opacity-25"),
    ("/assets/img/team/Aravind.png", "bg-primary bg-opacity-25")
]

# Find the avatar block in the AI experts section
old_avatars_1 = """                  <img src="https://i.pravatar.cc/150?img=32" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', zIndex: 5 }} />
                  <img src="https://i.pravatar.cc/150?img=12" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 4 }} />
                  <img src="https://i.pravatar.cc/150?img=47" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 3 }} />
                  <img src="https://i.pravatar.cc/150?img=14" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 2 }} />
                  <img src="https://i.pravatar.cc/150?img=68" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 1 }} />"""

new_avatars_1 = f"""                  <img src="{team_imgs[0][0]}" alt="Team" className="rounded-circle border border-2 border-white shadow-sm {team_imgs[0][1]}" style={{ width: '50px', height: '50px', objectFit: 'cover', zIndex: 5 }} />
                  <img src="{team_imgs[1][0]}" alt="Team" className="rounded-circle border border-2 border-white shadow-sm {team_imgs[1][1]}" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 4 }} />
                  <img src="{team_imgs[2][0]}" alt="Team" className="rounded-circle border border-2 border-white shadow-sm {team_imgs[2][1]}" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 3 }} />
                  <img src="{team_imgs[3][0]}" alt="Team" className="rounded-circle border border-2 border-white shadow-sm {team_imgs[3][1]}" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 2 }} />
                  <img src="{team_imgs[4][0]}" alt="Team" className="rounded-circle border border-2 border-white shadow-sm {team_imgs[4][1]}" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 1 }} />"""

content = content.replace(old_avatars_1, new_avatars_1)

# 3. Update Kick-off section avatars
old_avatars_2 = """                <img src="https://i.pravatar.cc/150?img=11" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm" style={{ width: '80px', height: '80px', objectFit: 'cover', zIndex: 3 }} />
                <img src="https://i.pravatar.cc/150?img=5" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm" style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 2 }} />
                <img src="https://i.pravatar.cc/150?img=12" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm" style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 1 }} />"""

new_avatars_2 = f"""                <img src="{team_imgs[0][0]}" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm {team_imgs[0][1]}" style={{ width: '80px', height: '80px', objectFit: 'cover', zIndex: 3 }} />
                <img src="{team_imgs[1][0]}" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm {team_imgs[1][1]}" style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 2 }} />
                <img src="{team_imgs[2][0]}" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm {team_imgs[2][1]}" style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 1 }} />"""

content = content.replace(old_avatars_2, new_avatars_2)

with open(filepath, "w") as f:
    f.write(content)

print("Successfully replaced placeholder images with real team PNGs.")
