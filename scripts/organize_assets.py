import os
import shutil

base_src = "public/assets/IMG"
dest_root = "public/assets"
categories = ["Fashion", "Product", "Wedding", "Portraiture"]

# Create destination dirs if not exist
for cat in categories:
    dest_path = os.path.join(dest_root, cat)
    os.makedirs(dest_path, exist_ok=True)

# List files
files = [f for f in os.listdir(base_src) if f.lower().endswith(('.jpeg', '.jpg', '.png'))]
files.sort()

# Move files distributing round-robin
for i, f in enumerate(files):
    cat = categories[i % len(categories)]
    src_file = os.path.join(base_src, f)
    # Check if file exists in destination to avoid overwrite error if rerun
    dest_file = os.path.join(dest_root, cat, f)
    if not os.path.exists(dest_file):
        try:
            shutil.move(src_file, dest_file)
            print(f"Moved {f} to {cat}")
        except Exception as e:
            print(f"Error moving {f}: {e}")
    else:
        print(f"Skipping {f}, already in {cat}")
