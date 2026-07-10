# Packer template — builds the distributable .ova so the whole course ships as one self-hosted
# image. Build:  packer init . && packer build apcyber.pkr.hcl
# Output: output/apcyber.ova  (gitignored). Uses the same provision/setup.sh as Vagrant.
packer {
  required_plugins {
    virtualbox = { source = "github.com/hashicorp/virtualbox", version = ">= 1.0.0" }
  }
}

source "virtualbox-iso" "apcyber" {
  guest_os_type        = "Ubuntu_64"
  iso_url              = "https://releases.ubuntu.com/22.04/ubuntu-22.04-live-server-amd64.iso"
  iso_checksum         = "none"   # pin a real checksum before building
  cpus                 = 4
  memory               = 8192
  disk_size            = 61440
  ssh_username         = "vagrant"
  ssh_password         = "vagrant"
  ssh_timeout          = "30m"
  format               = "ova"
  output_directory     = "output"
  vm_name              = "apcyber"
  shutdown_command     = "echo 'vagrant' | sudo -S shutdown -P now"
}

build {
  sources = ["source.virtualbox-iso.apcyber"]
  provisioner "file"  { source = "../../", destination = "/tmp/apcyber-src" }
  provisioner "shell" { inline = ["sudo mkdir -p /opt/apcyber", "sudo cp -r /tmp/apcyber-src/* /opt/apcyber/"] }
  provisioner "shell" {
    script = "../provision/setup.sh"
    environment_vars = ["MODE=instructor", "START_LABS=1", "MIRROR_PORT=8080", "REGISTRY_PORT=5000", "PORTAL_PORT=80", "UNITS=1"]
  }
}
