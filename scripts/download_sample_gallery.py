import os
import time
import subprocess

files = [
    # groom
    {"id": "1WgLkxgEYOjuBhmZYav-YCoFs715PatHk", "path": "public/images/new-gallery/more work & portraits/groom/2.jpg"},
    {"id": "1EeZY_Q5LoIwI1m7jeceDr4D-RU9p2U6U", "path": "public/images/new-gallery/more work & portraits/groom/3P9A7051.jpg"},
    {"id": "1rlsASlcp_WCK2tPwNn3FNX8eZo2AInTz", "path": "public/images/new-gallery/more work & portraits/groom/3P9A7657.jpg"},
    # couple
    {"id": "1QUZ7XauwIv4dmlVdl2PczN3l0RRRTuMy", "path": "public/images/new-gallery/more work & portraits/couple/1.jpg"},
    {"id": "108WwSpRh2c5mhvFY8HWFn16EAbEvrVRx", "path": "public/images/new-gallery/more work & portraits/couple/2_r.jpg"},
    {"id": "1mc1BmG-UGFbk5hUIdg2OIyKS3BEuLeF8", "path": "public/images/new-gallery/more work & portraits/couple/2.jpg"},
    # candid
    {"id": "1gWn09am3ZBwFzPB7fMGoDFjgtBSe290Z", "path": "public/images/new-gallery/more work & portraits/candid/1_copy.jpg"},
    {"id": "1YOcwDBLR1gdDRtMRgnAcR3WPclixa_S4", "path": "public/images/new-gallery/more work & portraits/candid/1.jpg"},
    {"id": "102MF0mB609GZBwYcC01hrMLouY53Vzxl", "path": "public/images/new-gallery/more work & portraits/candid/2.jpg"},
    # food & cafe
    {"id": "1gIM62w02HoUT6Gmqb-BfXrvTsOOSeA6i", "path": "public/images/new-gallery/more work & portraits/food & cafe/DSC01208.JPG"},
    {"id": "1UQ98tjDXAAUoUZj-jyrKQoIDbdoiMhin", "path": "public/images/new-gallery/more work & portraits/food & cafe/DSC01223.JPG"},
    {"id": "1tBKi-aDWTYuds9Mwa7yWZ-2Xc50eGo1l", "path": "public/images/new-gallery/more work & portraits/food & cafe/DSC01230.JPG"},
    # mayur prewedding
    {"id": "14QwVqpNoq48JtibnuAUh4CkECmB-Rhcl", "path": "public/images/new-gallery/mayur prewedding/1.jpg"},
    {"id": "1hsCUmwVEoF_zWq_iE2Ps_P8hn3QgAT1E", "path": "public/images/new-gallery/mayur prewedding/2.jpg"},
    {"id": "1cCjYf3kgoykW41tnKD_tJvXF6bLsmOOI", "path": "public/images/new-gallery/mayur prewedding/2c.jpg"},
]

def download_file(file_info):
    file_id = file_info["id"]
    output_path = file_info["path"]
    
    # Ensure folder exists
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    if os.path.exists(output_path):
        print(f"File {output_path} already exists. Skipping.")
        return True

    print(f"Downloading {output_path} (ID: {file_id})...")
    url = f"https://drive.google.com/uc?id={file_id}"
    
    # Call curl command line
    cmd = ["curl", "-L", "-o", output_path, url]
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        print(f"Successfully downloaded {output_path}")
        return True
    except subprocess.CalledProcessError as e:
        print(f"Error downloading {output_path}: {e.stderr}")
        return False

def main():
    print("Starting sample downloads...")
    success_count = 0
    for file_info in files:
        success = download_file(file_info)
        if success:
            success_count += 1
        # Sleep for 5 seconds to prevent rate limit
        time.sleep(5)
        
    print(f"Finished. Successfully downloaded {success_count}/{len(files)} files.")

if __name__ == "__main__":
    main()
