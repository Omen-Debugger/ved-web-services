import boto3
import os
from flask import Blueprint, request

ec2 = boto3.resource('ec2')
ec2_client = boto3.client('ec2')

aws_bp = Blueprint('aws', __name__)
SECURITY_GROUP_ID = os.getenv("AWS_SECURITY_GROUP_ID")


@aws_bp.route("/create_instance", methods=["POST"])
def create_instance():
    instance_config = request.get_json()
    ami_id = instance_config['amiId']
    # print(instance_config)
    instance_count = instance_config['instanceCount']
    key_name = instance_config['keyName']
    instance_name = instance_config['instanceName']
    # region_name = instance_config['regionName']
    machine_type = instance_config['machineType']
    disk_size = instance_config['diskSize']
    # instance_type
    # instance_name
    # arch
    # operating_sys


    ec2.create_instances(
        ImageId=ami_id,  # Replace with your AMI
        MinCount=1,
        MaxCount=int(instance_count),
        InstanceType=machine_type,
        KeyName=key_name,     # Replace with your key pair name
        SecurityGroupIds=[SECURITY_GROUP_ID],  # Replace with your security group ID
        #add instance_name as value
        BlockDeviceMappings=[
            {
                'DeviceName': '/dev/xvda',  # usually the root device
                'Ebs': {
                    'VolumeSize': int(disk_size),       # disk size in GiB
                    'VolumeType': 'gp3',    # optional (gp3/gp2/io1 etc.)
                    'DeleteOnTermination': True
                }
            }
        ],
        TagSpecifications=[
            {
                'ResourceType': 'instance',
                'Tags': [{'Key': 'Name', 'Value': instance_name}]
            }
        ],
        DryRun=False
    )
    response = ec2_client.describe_instances()

    for reservation in response['Reservations']:
        for instance in reservation['Instances']:
            print("Instance ID:", instance['InstanceId'])
    return response

@aws_bp.route("/create_s3", methods=["POST"])
def create_s3():
    s3 = boto3.client('s3')
    bucket_name = request.get_json()['bucketName']
    region = request.get_json()['region']
    print(bucket_name, region)
    response = s3.create_bucket(
        Bucket = bucket_name,
        CreateBucketConfiguration={
            'LocationConstraint': region,
        },
    )
    return response
