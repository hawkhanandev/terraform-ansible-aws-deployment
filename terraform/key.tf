resource "aws_key_pair" "my-key" {
  key_name   = "my-ec2-key"
  public_key = file(pathexpand("~/my-ec2-key.pub"))
}
